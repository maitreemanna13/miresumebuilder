import type { SectionId } from "@/lib/schema/resume";

export type NavSectionId = "template" | "contact" | SectionId | "ats" | "ai";

export const SECTION_LABELS: Record<NavSectionId, string> = {
  template: "Template & colour",
  contact: "Personal details",
  summary: "Professional summary",
  experience: "Work experience",
  education: "Education",
  skills: "Skills",
  projects: "Projects",
  certifications: "Certifications",
  awards: "Achievements & awards",
  languages: "Languages",
  custom: "Custom section",
  ats: "ATS check & job match",
  ai: "AI Assistant",
};
