import type { Resume, SectionId } from "@/lib/schema/resume";

// Default heading for each section — shared by the PDF templates and the
// Word export. The custom section uses the title the user typed.
export const DEFAULT_SECTION_TITLES: Record<SectionId, string> = {
  summary: "Summary",
  experience: "Experience",
  education: "Education",
  skills: "Skills",
  projects: "Projects",
  certifications: "Certifications",
  awards: "Awards",
  languages: "Languages",
  custom: "Additional Information",
};

export function sectionTitle(section: SectionId, resume: Resume): string {
  if (section === "custom") return resume.customSection?.title.trim() || DEFAULT_SECTION_TITLES.custom;
  return DEFAULT_SECTION_TITLES[section];
}

/** "English (Native) · Hindi (Fluent)" */
export function languagesLine(resume: Resume): string {
  return (resume.languages ?? [])
    .filter((l) => l.name.trim())
    .map((l) => (l.proficiency?.trim() ? `${l.name.trim()} (${l.proficiency.trim()})` : l.name.trim()))
    .join(" · ");
}

// Pasted bullets often keep their own marker ("• ", "- ", "* "), which
// would print as a double bullet. Strip one leading marker.
const LEADING_MARKER = /^\s*(?:[•●▪◦‣·∙*–—-]|\d{1,2}[.)])\s+/;
export function cleanBullet(text: string): string {
  return text.replace(LEADING_MARKER, "").trim();
}
