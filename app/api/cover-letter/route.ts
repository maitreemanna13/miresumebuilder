import { NextRequest, NextResponse } from "next/server";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { anthropic, REFINE_MODEL } from "@/lib/ai/client";
import { ResumeSchema, resumeForOutput } from "@/lib/schema/resume";
import {
  COVER_LETTER_SYSTEM_PROMPT,
  CoverLetterDraftSchema,
  CoverLetterRewriteSchema,
  buildDraftMessage,
  buildRewriteMessage,
  resumeForAi,
  type JobContext,
} from "@/lib/ai/coverLetter";
import { auth } from "@/auth";
import { AI_CREDIT_COST } from "@/lib/billing/plans";
import { consumeCredits, creditLimitMessage, getRequester, refundCredits } from "@/lib/billing/credits";

export const runtime = "nodejs";
export const maxDuration = 120;

const MAX_INSTRUCTION_LENGTH = 300;
const MAX_JOB_DESCRIPTION_LENGTH = 8000;
const MAX_PARAGRAPH_LENGTH = 1500;

function str(value: unknown, max: number): string | null {
  if (value === undefined || value === null) return "";
  return typeof value === "string" && value.length <= max ? value : null;
}

/**
 * Cover letter AI: { action: "draft" } writes the body paragraphs from the
 * resume and job; { action: "rewrite", paragraph, instruction } rewrites one
 * paragraph. Each costs AI_CREDIT_COST.coverLetter, refunded on failure.
 */
export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = ((await request.json()) as Record<string, unknown> | null) ?? {};
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { action } = body;
  if (action !== "draft" && action !== "rewrite") {
    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  }

  const parsedResume = ResumeSchema.safeParse(body.resume);
  if (!parsedResume.success) {
    return NextResponse.json({ error: "Invalid resume data" }, { status: 400 });
  }
  const resume = resumeForAi(resumeForOutput(parsedResume.data));
  if (!resume.contact.fullName.trim() && !resume.experience.length && !resume.summary.trim()) {
    return NextResponse.json(
      { error: "Add your details to your resume first — the assistant writes your letter from it." },
      { status: 400 }
    );
  }

  const jobTitle = str(body.jobTitle, 160);
  const company = str(body.company, 160);
  const recipientName = str(body.recipientName, 120);
  const jobDescription = str(body.jobDescription, MAX_JOB_DESCRIPTION_LENGTH);
  const instruction = str(body.instruction, MAX_INSTRUCTION_LENGTH);
  if ([jobTitle, company, recipientName, jobDescription, instruction].includes(null)) {
    return NextResponse.json({ error: "Some details are too long." }, { status: 400 });
  }
  const job: JobContext = { jobTitle: jobTitle!, company: company!, recipientName: recipientName!, jobDescription: jobDescription! };

  let message: string;
  if (action === "draft") {
    message = buildDraftMessage(resume, job, instruction!);
  } else {
    const paragraph = str(body.paragraph, MAX_PARAGRAPH_LENGTH);
    if (!paragraph?.trim()) {
      return NextResponse.json({ error: "Write something in this paragraph first." }, { status: 400 });
    }
    if (!instruction!.trim()) {
      return NextResponse.json({ error: "Say how to rewrite the paragraph." }, { status: 400 });
    }
    message = buildRewriteMessage(resume, job, paragraph, instruction!);
  }

  // Credits are checked only once the request is known to be valid.
  const session = await auth();
  const requester = getRequester(request, session?.user?.id);
  const spent = await consumeCredits(requester, AI_CREDIT_COST.coverLetter);
  if (!spent.ok) {
    return spent.reason === "limit"
      ? NextResponse.json({ error: creditLimitMessage(requester), code: "CREDITS_EXHAUSTED" }, { status: 402 })
      : NextResponse.json({ error: "AI is temporarily unavailable. Please try again shortly." }, { status: 503 });
  }

  let succeeded = false;
  try {
    const schema = action === "draft" ? CoverLetterDraftSchema : CoverLetterRewriteSchema;
    const response = await anthropic.messages.parse({
      model: REFINE_MODEL,
      max_tokens: 8000,
      thinking: { type: "adaptive" },
      system: COVER_LETTER_SYSTEM_PROMPT,
      messages: [{ role: "user", content: message }],
      // High effort for strict instruction following, above all "use only
      // facts from the resume" (same as the resume assistant).
      output_config: { format: zodOutputFormat(schema), effort: "high" },
    });

    if (response.stop_reason === "refusal") {
      return NextResponse.json({ error: "The assistant declined to write this." }, { status: 422 });
    }
    if (!response.parsed_output) {
      console.error("Cover letter AI returned no parsed output; stop_reason:", response.stop_reason, response.usage);
      return NextResponse.json({ error: "The assistant's answer came back incomplete. Please try again." }, { status: 502 });
    }

    succeeded = true;
    return NextResponse.json(response.parsed_output);
  } catch (err) {
    console.error("Cover letter AI request failed:", err);
    return NextResponse.json({ error: "The assistant couldn't finish. Please try again." }, { status: 500 });
  } finally {
    if (!succeeded) await refundCredits(requester, spent);
  }
}
