"use client";

import { useResumeStore } from "@/store/resumeStore";
import { useCoverLetterStore } from "@/store/coverLetterStore";
import { senderFromContact } from "@/lib/schema/coverLetter";
import type { CoverLetterDraft, CoverLetterRewrite } from "@/lib/ai/coverLetter";
import { track } from "@/lib/analytics";

export type AiResult<T> = { ok: true; data: T } | { ok: false; error: string; outOfCredits: boolean };

async function call<T>(payload: Record<string, unknown>): Promise<AiResult<T>> {
  const resume = useResumeStore.getState().resume;
  const { letter } = useCoverLetterStore.getState();
  try {
    const res = await fetch("/api/cover-letter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        // A typo'd email or link in the resume shouldn't block the assistant.
        resume: { ...resume, contact: senderFromContact(resume.contact) },
        jobTitle: letter.jobTitle,
        company: letter.company,
        recipientName: letter.recipientName,
        jobDescription: letter.jobDescription,
        ...payload,
      }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      if (res.status === 402) track("ai_limit_reached", { where: "cover_letter" });
      return { ok: false, error: data?.error ?? `Something went wrong (${res.status}).`, outOfCredits: res.status === 402 };
    }
    return { ok: true, data: data as T };
  } catch {
    return { ok: false, error: "Couldn't reach the assistant. Check your connection and try again.", outOfCredits: false };
  }
}

export function draftCoverLetter(instruction: string) {
  track("cover_letter_ai", { action: "draft" });
  return call<CoverLetterDraft>({ action: "draft", instruction });
}

export function rewriteParagraph(paragraph: string, instruction: string, preset: string) {
  track("cover_letter_ai", { action: "rewrite", preset });
  return call<CoverLetterRewrite>({ action: "rewrite", paragraph, instruction });
}
