"use client";

import { useResumeStore } from "@/store/resumeStore";
import { useCoverLetterStore } from "@/store/coverLetterStore";
import { getTemplateMeta } from "@/templates/catalog";
import { DEFAULT_LETTER_ACCENT, designForTemplateStyle, type CoverLetterDesignId } from "@/lib/schema/coverLetter";

/**
 * The letter's design and accent colour. Until the visitor picks their own,
 * both follow the resume: the design closest to the resume template's
 * style, and the resume's accent colour.
 */
export function useLetterLook(): { design: CoverLetterDesignId; accent: string; matchesResume: boolean } {
  const templateId = useResumeStore((s) => s.selectedTemplateId);
  const resumeAccent = useResumeStore((s) => s.selectedAccentColor);
  const designId = useCoverLetterStore((s) => s.designId);
  const accentColor = useCoverLetterStore((s) => s.accentColor);

  return {
    design: designId ?? designForTemplateStyle(getTemplateMeta(templateId)?.style),
    accent: accentColor ?? resumeAccent ?? DEFAULT_LETTER_ACCENT,
    matchesResume: designId === null && accentColor === null,
  };
}
