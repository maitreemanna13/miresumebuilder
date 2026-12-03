import { z } from "zod";

export const ContactSchema = z.object({
  fullName: z.string().max(120),
  headline: z.string().max(160).optional(),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().max(40).optional(),
  location: z.string().max(120).optional(),
  website: z.string().url().optional().or(z.literal("")),
  linkedin: z.string().url().optional().or(z.literal("")),
  github: z.string().url().optional().or(z.literal("")),
  // Base64 data URL of a client-resized profile photo (local-only, no
  // server upload). Optional — most templates don't render a photo.
  photoDataUrl: z.string().max(400_000).optional(),
});

// A project delivered as part of a job, nested under that experience entry
// — distinct from the top-level "projects" section (personal/side projects).
export const ExperienceProjectSchema = z.object({
  id: z.string(),
  name: z.string().max(160),
  client: z.string().max(160).optional(),
  // The person's role on this project (e.g. "Tech Lead") — separate from
  // their designation at the company, which lives on the parent entry.
  role: z.string().max(160).optional(),
  startDate: z.string().max(20).optional(),
  endDate: z.string().max(20).optional(),
  bullets: z.array(z.string().max(400)).max(15).default([]),
  technologies: z.array(z.string().max(40)).max(20).default([]),
});

export const ExperienceEntrySchema = z.object({
  id: z.string(),
  company: z.string().max(160),
  role: z.string().max(160),
  location: z.string().max(120).optional(),
  startDate: z.string().max(20).optional(),
  endDate: z.string().max(20).optional(),
  current: z.boolean().default(false),
  bullets: z.array(z.string().max(400)).max(12).default([]),
  projects: z.array(ExperienceProjectSchema).max(10).default([]),
});

export const EducationEntrySchema = z.object({
  id: z.string(),
  institution: z.string().max(160),
  degree: z.string().max(160),
  fieldOfStudy: z.string().max(160).optional(),
  startDate: z.string().max(20).optional(),
  endDate: z.string().max(20).optional(),
  gpa: z.string().max(20).optional(),
  bullets: z.array(z.string().max(300)).max(6).default([]),
});

export const ProjectEntrySchema = z.object({
  id: z.string(),
  name: z.string().max(160),
  link: z.string().url().optional().or(z.literal("")),
  description: z.string().max(500).optional(),
  bullets: z.array(z.string().max(300)).max(8).default([]),
  technologies: z.array(z.string().max(40)).max(20).default([]),
});

export const CertificationEntrySchema = z.object({
  id: z.string(),
  name: z.string().max(160),
  issuer: z.string().max(160).optional(),
  date: z.string().max(20).optional(),
  credentialUrl: z.string().url().optional().or(z.literal("")),
});

export const AwardEntrySchema = z.object({
  id: z.string(),
  name: z.string().max(160),
  issuer: z.string().max(160).optional(),
  date: z.string().max(20).optional(),
  description: z.string().max(300).optional(),
});

export const SkillGroupSchema = z.object({
  id: z.string(),
  label: z.string().max(60),
  items: z.array(z.string().max(40)).max(30).default([]),
});

export const LanguageEntrySchema = z.object({
  id: z.string(),
  name: z.string().max(60),
  proficiency: z.string().max(40).optional(),
});

// One free-form section with a title the user chooses (Volunteering,
// Publications, Interests…). Items follow the same shape as awards.
export const CustomItemSchema = z.object({
  id: z.string(),
  title: z.string().max(160),
  subtitle: z.string().max(160).optional(),
  date: z.string().max(40).optional(),
  bullets: z.array(z.string().max(300)).max(8).default([]),
});

export const CustomSectionSchema = z.object({
  title: z.string().max(60).default(""),
  items: z.array(CustomItemSchema).max(20).default([]),
});

export const SECTION_IDS = [
  "summary",
  "experience",
  "education",
  "skills",
  "projects",
  "certifications",
  "awards",
  "languages",
  "custom",
] as const;

export const SectionIdSchema = z.enum(SECTION_IDS);
export type SectionId = z.infer<typeof SectionIdSchema>;

export const ResumeSchema = z.object({
  schemaVersion: z.literal(1),
  contact: ContactSchema,
  summary: z.string().max(2000).default(""),
  experience: z.array(ExperienceEntrySchema).default([]),
  education: z.array(EducationEntrySchema).default([]),
  skills: z.array(SkillGroupSchema).default([]),
  projects: z.array(ProjectEntrySchema).default([]),
  certifications: z.array(CertificationEntrySchema).default([]),
  awards: z.array(AwardEntrySchema).default([]),
  languages: z.array(LanguageEntrySchema).max(15).default([]),
  customSection: CustomSectionSchema.default({ title: "", items: [] }),
  sectionOrder: z.array(SectionIdSchema).default([...SECTION_IDS]),
  // Sections the user switched off. Their content is kept (so switching
  // back on restores it) but nothing renders, exports or is ATS-checked.
  hiddenSections: z.array(SectionIdSchema).default([]),
});

export type Resume = z.infer<typeof ResumeSchema>;
export type Contact = z.infer<typeof ContactSchema>;
export type ExperienceEntry = z.infer<typeof ExperienceEntrySchema>;
export type ExperienceProject = z.infer<typeof ExperienceProjectSchema>;
export type EducationEntry = z.infer<typeof EducationEntrySchema>;
export type ProjectEntry = z.infer<typeof ProjectEntrySchema>;
export type CertificationEntry = z.infer<typeof CertificationEntrySchema>;
export type AwardEntry = z.infer<typeof AwardEntrySchema>;
export type SkillGroup = z.infer<typeof SkillGroupSchema>;
export type LanguageEntry = z.infer<typeof LanguageEntrySchema>;
export type CustomItem = z.infer<typeof CustomItemSchema>;

export const EMPTY_RESUME: Resume = {
  schemaVersion: 1,
  contact: { fullName: "" },
  summary: "",
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  awards: [],
  languages: [],
  customSection: { title: "", items: [] },
  sectionOrder: [...SECTION_IDS],
  hiddenSections: [],
};

/**
 * Brings a resume from any older saved shape up to date: new list fields
 * default to empty, and section ids added since it was saved are appended
 * to its order (so they can't silently go missing).
 */
export function normalizeResume(resume: Resume): Resume {
  const order = (resume.sectionOrder ?? []).filter((id) => (SECTION_IDS as readonly string[]).includes(id));
  return {
    ...resume,
    languages: resume.languages ?? [],
    customSection: resume.customSection ?? { title: "", items: [] },
    hiddenSections: resume.hiddenSections ?? [],
    sectionOrder: [...order, ...SECTION_IDS.filter((id) => !order.includes(id))],
  };
}

/**
 * The resume as templates, exports and the ATS check should see it:
 * normalised, with hidden sections emptied and left out of the order.
 * Stored data is never modified.
 */
export function resumeForOutput(input: Resume): Resume {
  const resume = normalizeResume(input);
  const hidden = new Set(resume.hiddenSections);
  if (hidden.size === 0) return resume;
  return {
    ...resume,
    summary: hidden.has("summary") ? "" : resume.summary,
    experience: hidden.has("experience") ? [] : resume.experience,
    education: hidden.has("education") ? [] : resume.education,
    skills: hidden.has("skills") ? [] : resume.skills,
    projects: hidden.has("projects") ? [] : resume.projects,
    certifications: hidden.has("certifications") ? [] : resume.certifications,
    awards: hidden.has("awards") ? [] : resume.awards,
    languages: hidden.has("languages") ? [] : resume.languages,
    customSection: hidden.has("custom") ? { ...resume.customSection, items: [] } : resume.customSection,
    sectionOrder: resume.sectionOrder.filter((id) => !hidden.has(id)),
  };
}

// "Best-effort" variant for AI extraction from an uploaded resume: every
// field is optional so the model isn't forced to fabricate missing data.
export const ResumeExtractionSchema = z.object({
  contact: ContactSchema.partial(),
  summary: z.string().max(2000).optional(),
  experience: z
    .array(ExperienceEntrySchema.omit({ id: true, projects: true }).partial({ current: true }))
    .default([]),
  education: z.array(EducationEntrySchema.omit({ id: true })).default([]),
  skills: z.array(SkillGroupSchema.omit({ id: true })).default([]),
  projects: z.array(ProjectEntrySchema.omit({ id: true })).default([]),
  certifications: z.array(CertificationEntrySchema.omit({ id: true })).default([]),
});

export type ResumeExtraction = z.infer<typeof ResumeExtractionSchema>;
