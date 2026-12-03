"use client";

import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { useResumeStore } from "@/store/resumeStore";
import type { Resume } from "@/lib/schema/resume";
import { track } from "@/lib/analytics";

/**
 * Loads an example into the editor. The server page passes the ready-made
 * draft, so the examples' content isn't shipped to the browser as code.
 */
export function UseExampleButton({ slug, draft, templateId }: { slug: string; draft: Resume; templateId?: string }) {
  const router = useRouter();
  const replaceResume = useResumeStore((s) => s.replaceResume);
  const setSelectedTemplateId = useResumeStore((s) => s.setSelectedTemplateId);
  const currentName = useResumeStore((s) => s.resume.contact.fullName);

  function start() {
    if (
      currentName.trim() &&
      currentName !== "Your Name" &&
      !window.confirm("This replaces the resume currently saved in this browser. You can undo it in the editor. Continue?")
    ) {
      return;
    }
    replaceResume(draft);
    if (templateId) setSelectedTemplateId(templateId);
    track("journey_start", { journey: "example", example: slug });
    router.push("/build");
  }

  return (
    <button
      type="button"
      onClick={start}
      className="inline-flex items-center justify-center gap-2 rounded-lg bg-plum px-6 py-3.5 font-display text-sm font-semibold text-on-plum shadow-sm transition-colors hover:bg-plum-hover"
    >
      Start from this example <ArrowRight aria-hidden className="h-4 w-4" />
    </button>
  );
}
