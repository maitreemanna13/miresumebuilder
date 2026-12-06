"use client";

import { useResumeStore } from "@/store/resumeStore";
import { useCoverLetterStore } from "@/store/coverLetterStore";
import { CoverLetterShell } from "@/components/coverLetter/CoverLetterShell";

export default function CoverLetterPage() {
  // The letter uses the resume's contact details, so wait for both saved documents.
  const resumeReady = useResumeStore((s) => s.hasHydrated);
  const letterReady = useCoverLetterStore((s) => s.hasHydrated);

  if (!resumeReady || !letterReady) {
    return <div className="p-8 text-sm text-zinc-500">Loading…</div>;
  }

  return (
    <div className="flex h-dvh flex-col bg-page">
      <CoverLetterShell />
    </div>
  );
}
