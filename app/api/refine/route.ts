import { NextRequest, NextResponse } from "next/server";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { anthropic, REFINE_MODEL } from "@/lib/ai/client";
import { ResumeSchema } from "@/lib/schema/resume";
import {
  RefineResponseSchema,
  REFINE_SYSTEM_PROMPT,
  buildRefineUserMessage,
} from "@/lib/ai/refine";
import { auth } from "@/auth";
import { AI_CREDIT_COST } from "@/lib/billing/plans";
import {
  consumeCredits,
  creditLimitMessage,
  getRequester,
  refundCredits,
} from "@/lib/billing/credits";

export const runtime = "nodejs";
// Whole-resume rewrites can take over a minute; without this the
// platform's default function timeout can cut them off.
export const maxDuration = 300;

const MAX_INSTRUCTION_LENGTH = 500;
// Generous headroom over a typical job posting's length, bounded to keep
// cost/abuse in check.
const MAX_JOB_DESCRIPTION_LENGTH = 8000;

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { resume: resumeInput, instruction, jobDescription } =
    (body as { resume?: unknown; instruction?: unknown; jobDescription?: unknown } | null) ?? {};

  const parsedResume = ResumeSchema.safeParse(resumeInput);
  if (!parsedResume.success) {
    return NextResponse.json({ error: "Invalid resume data" }, { status: 400 });
  }

  if (typeof instruction !== "string" || !instruction.trim()) {
    return NextResponse.json({ error: "Instruction is required" }, { status: 400 });
  }
  if (instruction.length > MAX_INSTRUCTION_LENGTH) {
    return NextResponse.json({ error: "Instruction is too long" }, { status: 400 });
  }

  let jobDescriptionText: string | undefined;
  if (jobDescription !== undefined) {
    if (typeof jobDescription !== "string" || !jobDescription.trim()) {
      return NextResponse.json({ error: "Job description is empty" }, { status: 400 });
    }
    if (jobDescription.length > MAX_JOB_DESCRIPTION_LENGTH) {
      return NextResponse.json({ error: "Job description is too long" }, { status: 400 });
    }
    jobDescriptionText = jobDescription;
  }

  // Credits are checked only after the request is known to be valid, so a
  // malformed request never costs the user anything.
  const session = await auth();
  const requester = getRequester(request, session?.user?.id);
  const cost = jobDescriptionText ? AI_CREDIT_COST.tailor : AI_CREDIT_COST.refine;
  const spent = await consumeCredits(requester, cost);
  if (!spent.ok) {
    return spent.reason === "limit"
      ? NextResponse.json(
          { error: creditLimitMessage(requester), code: "CREDITS_EXHAUSTED" },
          { status: 402 }
        )
      : NextResponse.json(
          { error: "AI is temporarily unavailable. Please try again shortly." },
          { status: 503 }
        );
  }

  let succeeded = false;
  try {
    const response = await anthropic.messages.parse({
      model: REFINE_MODEL,
      // Thinking tokens count toward this cap. 4096 was enough for one-
      // section edits but truncated whole-resume rewrites (e.g. the ATS
      // "Fix all writing issues" request), leaving no parseable output.
      // This is a ceiling, not a charge — normal requests use far less.
      max_tokens: 16000,
      thinking: { type: "adaptive" },
      system: REFINE_SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          // Never send the photo: it's up to 400 KB of base64 the model can't
          // edit, and would cost tens of thousands of tokens per request.
          content: buildRefineUserMessage(
            { ...parsedResume.data, contact: { ...parsedResume.data.contact, photoDataUrl: undefined } },
            instruction,
            jobDescriptionText
          ),
        },
      ],
      output_config: {
        format: zodOutputFormat(RefineResponseSchema),
        // High effort for strict instruction following — above all the
        // "never invent facts" rule. (Haiku 5.5 defaults to medium.)
        effort: "high",
      },
    });

    if (response.stop_reason === "refusal") {
      return NextResponse.json(
        { error: "The assistant declined to process this request." },
        { status: 422 }
      );
    }

    if (response.stop_reason === "max_tokens") {
      console.error("Refine hit max_tokens; usage:", response.usage);
      return NextResponse.json(
        {
          error:
            "That change was too large to finish in one go. Try fixing one issue at a time, or one section at a time.",
        },
        { status: 502 }
      );
    }

    if (!response.parsed_output) {
      console.error("Refine returned no parsed output; stop_reason:", response.stop_reason);
      return NextResponse.json(
        { error: "The assistant's response was malformed. Try rephrasing your instruction." },
        { status: 502 }
      );
    }

    succeeded = true;
    return NextResponse.json(response.parsed_output);
  } catch (err) {
    console.error("Refine request failed:", err);
    // The model's structured output failed our own Zod validation (e.g. a
    // field came back longer than its cap) — distinct from a genuine API
    // failure, and worth telling the user something actionable.
    const message = err instanceof Error ? err.message : String(err);
    if (message.includes("Failed to parse structured output")) {
      return NextResponse.json(
        {
          error:
            "The assistant's response didn't fit the expected format. Try a shorter or more specific instruction.",
        },
        { status: 502 }
      );
    }
    return NextResponse.json({ error: "AI refinement failed. Please try again." }, { status: 500 });
  } finally {
    if (!succeeded) await refundCredits(requester, spent);
  }
}
