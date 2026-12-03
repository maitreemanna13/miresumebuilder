import type { Resume } from "@/lib/schema/resume";
import type { AtsCheck } from "./checkResume";
import { dateValue } from "./checkResume";

// How each ATS check can be fixed. Three kinds:
//  - "section": only the user knows the fact (phone, dates, metrics) — open
//    the right editor section.
//  - "auto":    a mechanical fix we can apply instantly and undo (sorting,
//    date formats, template switch). No AI, no credits.
//  - "ai":      a wording fix the AI can make from existing content. Goes
//    through the normal AI panel, so the user reviews and approves the diff.
//
// Things the AI must never do are deliberately NOT offered as AI fixes:
// adding metrics/numbers (it would have to invent them), adding skills,
// or filling in missing contact details or dates.

export type EditorSection = "template" | "contact" | "summary" | "experience" | "education" | "skills";
export type AutoFixId = "sort-experience" | "normalize-dates" | "ats-template";

export type AtsFix =
  | { kind: "section"; label: string; section: EditorSection }
  | { kind: "auto"; label: string; autoFix: AutoFixId }
  | { kind: "ai"; label: string; instruction: string };

export const NO_INVENT = "Use only facts already in my resume; don't add numbers, skills or achievements.";

const AI_INSTRUCTIONS: Record<string, string> = {
  "action-verbs": `Rewrite bullets that start with weak phrases (Responsible for, Worked on, Helped, Assisted, Handled, Involved in) to start with strong action verbs. Keep each bullet's meaning. ${NO_INVENT}`,
  "bullet-length": `Shorten any bullet longer than 30 words to one concise line, keeping every fact. ${NO_INVENT}`,
  pronouns: `Remove first-person pronouns (I, me, my) from my summary and bullets, using implied first person. ${NO_INVENT}`,
  cliches: `Replace clichés (hardworking, team player, results-driven, detail-oriented, etc.) with specific statements drawn from my experience, or remove them. ${NO_INVENT}`,
};

export function getFix(check: AtsCheck, resume: Resume): AtsFix | null {
  if (check.status === "pass") return null;
  switch (check.id) {
    case "name":
    case "email":
    case "phone":
    case "location":
    case "linkedin":
      return { kind: "section", label: "Add in Contact", section: "contact" };
    case "layout":
      return { kind: "auto", label: "Switch to an ATS-safe template", autoFix: "ats-template" };
    case "experience-or-projects":
    case "bullets-per-role":
    case "dates-present":
    case "quantified":
      return { kind: "section", label: "Edit Experience", section: "experience" };
    case "education":
      return { kind: "section", label: "Add Education", section: "education" };
    case "skills":
      return { kind: "section", label: "Edit Skills", section: "skills" };
    case "summary": {
      const hasContent = resume.experience.length > 0 || resume.skills.length > 0;
      if (!hasContent) return { kind: "section", label: "Write a summary", section: "summary" };
      return {
        kind: "ai",
        label: resume.summary.trim() ? "Rewrite with AI" : "Draft with AI",
        instruction: resume.summary.trim()
          ? `Rewrite my summary as 2-4 sentences (40-80 words): role and level, years of experience, top skills, and one achievement already in my resume. ${NO_INVENT}`
          : `Write a 2-4 sentence summary (40-80 words) from my existing experience, skills and education. ${NO_INVENT}`,
      };
    }
    case "date-format":
      return { kind: "auto", label: "Make date formats consistent", autoFix: "normalize-dates" };
    case "chronology":
      return { kind: "auto", label: "Sort roles newest first", autoFix: "sort-experience" };
    case "length":
      return { kind: "section", label: "Edit Experience", section: "experience" };
    default:
      return AI_INSTRUCTIONS[check.id]
        ? { kind: "ai", label: "Fix with AI", instruction: AI_INSTRUCTIONS[check.id] }
        : null;
  }
}

/**
 * One AI request (1 credit) covering every failing wording check. Kept
 * short because the refine API caps instructions at 500 characters.
 */
export function combinedAiInstruction(checks: AtsCheck[]): string | null {
  const ids = new Set(checks.filter((c) => c.status !== "pass").map((c) => c.id));
  const parts: string[] = [];
  if (ids.has("action-verbs")) parts.push("start every bullet with a strong action verb instead of phrases like 'Responsible for' or 'Worked on'");
  if (ids.has("bullet-length")) parts.push("shorten bullets over 30 words");
  if (ids.has("pronouns")) parts.push("remove I/me/my");
  if (ids.has("cliches")) parts.push("replace clichés with specifics from my resume");
  if (ids.has("summary")) parts.push("make the summary 2-4 sentences (40-80 words)");
  if (parts.length < 2) return null;
  return `Fix these resume issues: ${parts.join("; ")}. ${NO_INVENT}`;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "03/2020", "3-2020", "March 2020", "mar 2020" → "Mar 2020". Other values unchanged. */
export function normalizeDate(value: string | undefined): string | undefined {
  if (!value) return value;
  const v = value.trim();
  const numeric = v.match(/^(\d{1,2})[/-](\d{4})$/);
  if (numeric) {
    const m = Number(numeric[1]);
    return m >= 1 && m <= 12 ? `${MONTHS[m - 1]} ${numeric[2]}` : value;
  }
  const named = v.match(/^([A-Za-z]{3,9})\.? (\d{4})$/);
  if (named) {
    const idx = MONTHS.findIndex((m) => named[1].toLowerCase().startsWith(m.toLowerCase()));
    return idx >= 0 ? `${MONTHS[idx]} ${named[2]}` : value;
  }
  return value;
}

export function normalizeDates(resume: Resume): Resume {
  return {
    ...resume,
    experience: resume.experience.map((e) => ({
      ...e,
      startDate: normalizeDate(e.startDate),
      endDate: normalizeDate(e.endDate),
      projects: e.projects.map((p) => ({ ...p, startDate: normalizeDate(p.startDate), endDate: normalizeDate(p.endDate) })),
    })),
    education: resume.education.map((e) => ({
      ...e,
      startDate: normalizeDate(e.startDate),
      endDate: normalizeDate(e.endDate),
    })),
    certifications: resume.certifications.map((c) => ({ ...c, date: normalizeDate(c.date) })),
    awards: resume.awards.map((a) => ({ ...a, date: normalizeDate(a.date) })),
  };
}

/** Current roles first, then by start date, newest first. Undated roles keep their place at the end. */
export function sortExperienceNewestFirst(resume: Resume): Resume {
  const indexed = resume.experience.map((e, i) => ({ e, i }));
  indexed.sort((a, b) => {
    if (a.e.current !== b.e.current) return a.e.current ? -1 : 1;
    const av = dateValue(a.e.startDate);
    const bv = dateValue(b.e.startDate);
    if (av === null && bv === null) return a.i - b.i;
    if (av === null) return 1;
    if (bv === null) return -1;
    return bv - av || a.i - b.i;
  });
  return { ...resume, experience: indexed.map((x) => x.e) };
}
