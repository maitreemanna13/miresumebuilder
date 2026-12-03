import type { Resume } from "@/lib/schema/resume";

// Deterministic, explainable ATS-readiness checks. No AI, no network —
// runs entirely in the browser, so it's free to offer without limits.
// Every check says what was found, why it matters, and how to fix it.
//
// The score is a readability/completeness heuristic, not a prediction of
// any specific employer's ATS — the UI says so explicitly.

export type CheckStatus = "pass" | "warn" | "fail";

export interface AtsCheck {
  id: string;
  status: CheckStatus;
  title: string;
  /** What we found, in plain language. */
  detail: string;
  /** Why this matters to an ATS or recruiter. */
  why: string;
  /** Concrete next step; omitted when the check passes. */
  fix?: string;
  weight: number;
}

export interface AtsCategory {
  id: "contact" | "structure" | "content" | "dates" | "length";
  label: string;
  checks: AtsCheck[];
  score: number; // 0-100 within this category
}

export interface AtsReport {
  score: number; // 0-100 overall
  grade: "Excellent" | "Good" | "Needs work" | "Poor";
  categories: AtsCategory[];
  topFixes: AtsCheck[];
}

export interface LayoutInfo {
  templateName: string;
  layout: "single-column" | "two-column";
  photo: boolean;
}

const WEAK_OPENERS = [
  "responsible for",
  "worked on",
  "helped",
  "assisted",
  "duties included",
  "involved in",
  "tasked with",
  "in charge of",
  "participated in",
  "handled",
];

const CLICHES = [
  "hardworking",
  "hard-working",
  "team player",
  "go-getter",
  "synergy",
  "results-driven",
  "self-motivated",
  "think outside the box",
  "detail-oriented",
  "dynamic individual",
  "proven track record",
  "best of breed",
];

const PRONOUN_RE = /\b(i|me|my|myself)\b/i;
const NUMBER_RE = /(\d|%|₹|\$|\blakh\b|\bcrore\b)/i;

function words(text: string): number {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

function allBullets(resume: Resume): string[] {
  return [
    ...resume.experience.flatMap((e) => [...e.bullets, ...e.projects.flatMap((p) => p.bullets)]),
    ...resume.projects.flatMap((p) => p.bullets),
  ].filter((b) => b.trim());
}

export function resumeToText(resume: Resume): string {
  const c = resume.contact;
  return [
    c.fullName,
    c.headline,
    resume.summary,
    ...resume.experience.flatMap((e) => [
      e.role,
      e.company,
      e.location,
      ...e.bullets,
      ...e.projects.flatMap((p) => [p.name, p.role, ...p.bullets, ...p.technologies]),
    ]),
    ...resume.education.flatMap((e) => [e.degree, e.fieldOfStudy, e.institution, ...e.bullets]),
    ...resume.skills.flatMap((s) => [s.label, ...s.items]),
    ...resume.projects.flatMap((p) => [p.name, p.description, ...p.bullets, ...p.technologies]),
    ...resume.certifications.flatMap((c) => [c.name, c.issuer]),
    ...resume.awards.flatMap((a) => [a.name, a.issuer, a.description]),
  ]
    .filter(Boolean)
    .join("\n");
}

function dateFormat(value: string): string {
  const v = value.trim().toLowerCase();
  if (/^(present|current|now)$/.test(v)) return "present";
  if (/^[a-z]{3,9}\.? \d{4}$/.test(v)) return "month-year";
  if (/^\d{1,2}[/-]\d{4}$/.test(v)) return "numeric";
  if (/^\d{4}$/.test(v)) return "year";
  return "other";
}

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/** Best-effort sortable value (year*12+month) for a resume date string. */
export function dateValue(value: string | undefined): number | null {
  if (!value) return null;
  const v = value.trim().toLowerCase();
  const year = v.match(/(19|20)\d{2}/)?.[0];
  if (!year) return null;
  const monthName = MONTHS.findIndex((m) => v.includes(m));
  const numericMonth = v.match(/^(\d{1,2})[/-]/)?.[1];
  const month = monthName >= 0 ? monthName : numericMonth ? Number(numericMonth) - 1 : 0;
  return Number(year) * 12 + month;
}

function check(
  id: string,
  status: CheckStatus,
  title: string,
  detail: string,
  why: string,
  fix: string | undefined,
  weight = 1
): AtsCheck {
  return { id, status, title, detail, why, fix: status === "pass" ? undefined : fix, weight };
}

function categoryScore(checks: AtsCheck[]): number {
  const total = checks.reduce((s, c) => s + c.weight, 0);
  if (!total) return 100;
  const earned = checks.reduce(
    (s, c) => s + (c.status === "pass" ? c.weight : c.status === "warn" ? c.weight / 2 : 0),
    0
  );
  return Math.round((earned / total) * 100);
}

export function checkResume(resume: Resume, layout: LayoutInfo): AtsReport {
  const c = resume.contact;
  const bullets = allBullets(resume);

  // ---- Contact --------------------------------------------------------
  const contact: AtsCheck[] = [
    check(
      "name",
      c.fullName.trim() ? "pass" : "fail",
      "Full name",
      c.fullName.trim() ? `Found "${c.fullName.trim()}".` : "No name entered.",
      "ATS systems create the candidate record from your name — without it, your application may be unattributable.",
      "Add your full name in the Contact section.",
      2
    ),
    check(
      "email",
      c.email?.trim() ? "pass" : "fail",
      "Email address",
      c.email?.trim() ? "Email address present." : "No email address.",
      "Recruiters contact you by email; most ATS make it a required field.",
      "Add a professional email address (ideally firstname.lastname@…).",
      2
    ),
    check(
      "phone",
      c.phone?.trim() ? "pass" : "warn",
      "Phone number",
      c.phone?.trim() ? "Phone number present." : "No phone number.",
      "Many recruiters, especially in India, shortlist by calling first.",
      "Add a phone number with country code, e.g. +91 98765 43210."
    ),
    check(
      "location",
      c.location?.trim() ? "pass" : "warn",
      "Location",
      c.location?.trim() ? `Location: ${c.location.trim()}.` : "No city/location.",
      "Recruiters often filter candidates by city or willingness to relocate.",
      "Add your city (and state/country). You don't need a full address."
    ),
    check(
      "linkedin",
      c.linkedin?.trim() ? "pass" : "warn",
      "LinkedIn profile",
      c.linkedin?.trim() ? "LinkedIn URL present." : "No LinkedIn URL.",
      "Recruiters routinely cross-check LinkedIn; a link saves them a search.",
      "Add your LinkedIn profile URL in the Contact section.",
      0.5
    ),
  ];

  // ---- Structure ------------------------------------------------------
  const hasExperience = resume.experience.length > 0;
  const hasProjects = resume.projects.length > 0;
  const skillCount = resume.skills.reduce((s, g) => s + g.items.filter((i) => i.trim()).length, 0);
  const structure: AtsCheck[] = [
    check(
      "layout",
      layout.layout === "single-column" && !layout.photo ? "pass" : "warn",
      "ATS-friendly layout",
      layout.layout === "single-column" && !layout.photo
        ? `"${layout.templateName}" is single-column with no photo.`
        : `"${layout.templateName}" uses ${
            layout.layout === "two-column" ? "a multi-column layout" : "a single column"
          }${layout.photo ? " with a photo area" : ""}.`,
      "Some older ATS read text strictly left-to-right, which can interleave side-by-side columns; images are ignored. Modern systems usually cope, but single-column is the safest choice for online applications.",
      "For online job portals, switch to a template marked ATS-safe. Keep this design for emailing or printing — your content carries over.",
      1.5
    ),
    check(
      "experience-or-projects",
      hasExperience ? "pass" : hasProjects ? "warn" : "fail",
      "Work experience",
      hasExperience
        ? `${resume.experience.length} role(s) listed.`
        : hasProjects
          ? "No work experience, but projects are listed."
          : "No work experience or projects.",
      "Experience is the section ATS and recruiters weigh most heavily.",
      hasProjects
        ? "If you're a fresher, internships, freelance work and volunteering count as experience — add them."
        : "Add your work experience, internships or projects.",
      2
    ),
    check(
      "education",
      resume.education.length ? "pass" : "warn",
      "Education",
      resume.education.length
        ? `${resume.education.length} ${resume.education.length === 1 ? "entry" : "entries"} listed.`
        : "No education listed.",
      "Many job filters screen on degree; a missing education section can auto-reject you.",
      "Add your highest qualification (degree, institution, year)."
    ),
    check(
      "skills",
      skillCount >= 6 ? "pass" : skillCount > 0 ? "warn" : "fail",
      "Skills section",
      skillCount ? `${skillCount} skill(s) listed.` : "No skills listed.",
      "ATS keyword matching leans heavily on an explicit skills list.",
      "List 6–20 relevant hard skills (tools, technologies, methods), grouped by type.",
      1.5
    ),
  ];

  // ---- Content --------------------------------------------------------
  const summaryWords = words(resume.summary);
  const weakBullets = bullets.filter((b) =>
    WEAK_OPENERS.some((w) => b.trim().toLowerCase().startsWith(w))
  );
  const quantified = bullets.filter((b) => NUMBER_RE.test(b));
  const quantifiedRatio = bullets.length ? quantified.length / bullets.length : 0;
  const longBullets = bullets.filter((b) => words(b) > 35);
  const pronounHits = [resume.summary, ...bullets].filter((t) => PRONOUN_RE.test(t));
  const fullText = resumeToText(resume).toLowerCase();
  const cliches = CLICHES.filter((p) => fullText.includes(p));
  const thinRoles = resume.experience.filter((e) => e.bullets.length + e.projects.length < 2);

  const content: AtsCheck[] = [
    check(
      "summary",
      summaryWords >= 25 && summaryWords <= 120 ? "pass" : summaryWords === 0 ? "fail" : "warn",
      "Professional summary",
      summaryWords === 0
        ? "No summary."
        : `${summaryWords} words${summaryWords < 25 ? " — quite short" : summaryWords > 120 ? " — quite long" : ""}.`,
      "A 2–4 sentence summary is where recruiters decide whether to keep reading, and a natural place for your core keywords.",
      "Write 2–4 sentences: your role/level, years of experience, top skills, and one concrete achievement."
    ),
    check(
      "bullets-per-role",
      hasExperience && thinRoles.length === 0 ? "pass" : "warn",
      "Detail under each role",
      !hasExperience
        ? "No roles to check."
        : thinRoles.length
          ? `${thinRoles.length} role(s) have fewer than 2 bullet points: ${thinRoles
              .map((r) => r.role || r.company)
              .slice(0, 3)
              .join(", ")}.`
          : "Every role has at least 2 bullet points.",
      "Bullets are where your keywords and achievements live; a role with no detail gives ATS nothing to match.",
      "Add 3–6 bullets per recent role describing what you did and the result."
    ),
    check(
      "action-verbs",
      !bullets.length ? "fail" : weakBullets.length === 0 ? "pass" : weakBullets.length <= 2 ? "warn" : "fail",
      "Strong opening verbs",
      !bullets.length
        ? "No bullet points yet."
        : weakBullets.length
          ? `${weakBullets.length} bullet(s) start with passive phrases like "${WEAK_OPENERS.find((w) =>
              weakBullets[0].toLowerCase().startsWith(w)
            )}".`
          : "Bullets start with active verbs.",
      "Recruiters skim the first words of each bullet. \"Responsible for\" describes a job description, not what you achieved.",
      "Start each bullet with what you did: Led, Built, Reduced, Launched, Negotiated, Trained…",
      1.5
    ),
    check(
      "quantified",
      quantifiedRatio >= 0.3 ? "pass" : quantifiedRatio > 0 ? "warn" : "fail",
      "Measurable results",
      bullets.length
        ? `${quantified.length} of ${bullets.length} bullets (${Math.round(quantifiedRatio * 100)}%) include a number.`
        : "No bullet points yet.",
      "Numbers (%, ₹, time saved, team size, volume) make impact concrete and are what recruiters remember.",
      "Where you genuinely know the figure, add it: how many, how much, how fast. Don't estimate numbers you can't back up in an interview.",
      1.5
    ),
    check(
      "bullet-length",
      longBullets.length === 0 ? "pass" : "warn",
      "Concise bullets",
      longBullets.length
        ? `${longBullets.length} bullet(s) are longer than 35 words.`
        : "Bullets are a readable length.",
      "Recruiters spend seconds per resume; long bullets get skipped.",
      "Split long bullets or trim them to one line or two (about 15–30 words)."
    ),
    check(
      "pronouns",
      pronounHits.length === 0 ? "pass" : "warn",
      "No first-person pronouns",
      pronounHits.length ? `"I/me/my" appears in ${pronounHits.length} place(s).` : "No first-person pronouns.",
      "Resume convention is implied first person (\"Led a team\", not \"I led a team\").",
      "Remove I/me/my from the summary and bullets.",
      0.5
    ),
    check(
      "cliches",
      cliches.length === 0 ? "pass" : "warn",
      "Avoids clichés",
      cliches.length ? `Found: ${cliches.join(", ")}.` : "No common clichés found.",
      "Generic phrases take space without proving anything; recruiters skip over them.",
      "Replace each with evidence — show the teamwork or results instead of claiming them.",
      0.5
    ),
  ];

  // ---- Dates ----------------------------------------------------------
  const missingDates = resume.experience.filter((e) => !e.startDate?.trim() || (!e.endDate?.trim() && !e.current));
  const formats = new Set(
    [...resume.experience, ...resume.education]
      .flatMap((e) => [e.startDate, e.endDate])
      .filter((d): d is string => !!d?.trim())
      .map(dateFormat)
      .filter((f) => f !== "present")
  );
  const starts = resume.experience.map((e) => dateValue(e.startDate));
  const outOfOrder = starts.some((v, i) => i > 0 && v !== null && starts[i - 1] !== null && v > starts[i - 1]!);

  const dates: AtsCheck[] = [
    check(
      "dates-present",
      !hasExperience || missingDates.length === 0 ? "pass" : "fail",
      "Start and end dates",
      missingDates.length
        ? `${missingDates.length} role(s) are missing a start or end date (or "current").`
        : "All roles have dates.",
      "ATS calculate years of experience from your dates; missing dates can fail minimum-experience filters.",
      "Add month and year for every start and end date, or tick \"current\".",
      1.5
    ),
    check(
      "date-format",
      formats.size <= 1 ? "pass" : "warn",
      "Consistent date format",
      formats.size <= 1 ? "Dates use one consistent format." : "Dates mix different formats.",
      "Mixed formats (\"Jan 2021\", \"03/2020\", \"2019\") can be parsed inconsistently.",
      "Use one format everywhere — \"Jan 2021\" is the most widely parsed."
    ),
    check(
      "chronology",
      !outOfOrder ? "pass" : "warn",
      "Most recent role first",
      outOfOrder ? "Roles aren't in reverse-chronological order." : "Roles are in reverse-chronological order.",
      "Recruiters and ATS expect your latest role at the top.",
      "Drag your most recent role to the top of the Experience section."
    ),
  ];

  // ---- Length ---------------------------------------------------------
  const totalWords = words(resumeToText(resume));
  const length: AtsCheck[] = [
    check(
      "length",
      totalWords >= 200 && totalWords <= 900 ? "pass" : totalWords < 100 ? "fail" : "warn",
      "Overall length",
      `About ${totalWords} words.`,
      totalWords < 200
        ? "Very short resumes give ATS too few keywords to match."
        : "Most recruiters expect 1 page (freshers) to 2 pages (experienced).",
      totalWords < 200
        ? "Add detail to your experience, projects and skills."
        : "Trim older or less relevant roles to fit within about 2 pages."
    ),
  ];

  // Checks that look for a *problem* (pronouns, clichés, long bullets, date
  // consistency…) would pass vacuously on an empty resume. With nothing to
  // evaluate they're excluded from the score instead of inflating it.
  const notApplicable = new Set<string>();
  if (!bullets.length) ["bullet-length", "pronouns", "cliches"].forEach((id) => notApplicable.add(id));
  if (!hasExperience) ["dates-present", "date-format", "chronology", "bullets-per-role"].forEach((id) => notApplicable.add(id));
  for (const list of [content, dates]) {
    for (const item of list) {
      if (notApplicable.has(item.id)) {
        item.weight = 0;
        item.status = "pass";
        item.detail = "Nothing to check yet — add experience first.";
        item.fix = undefined;
      }
    }
  }

  const categories: AtsCategory[] = [
    { id: "contact", label: "Contact details", checks: contact, score: 0 },
    { id: "structure", label: "Structure & layout", checks: structure, score: 0 },
    { id: "content", label: "Content quality", checks: content, score: 0 },
    { id: "dates", label: "Dates & timeline", checks: dates, score: 0 },
    { id: "length", label: "Length", checks: length, score: 0 },
  ].map((cat) => ({ ...cat, score: categoryScore(cat.checks) })) as AtsCategory[];

  const everything = categories.flatMap((cat) => cat.checks);
  const score = categoryScore(everything);
  const grade = score >= 85 ? "Excellent" : score >= 70 ? "Good" : score >= 50 ? "Needs work" : "Poor";
  const topFixes = everything
    .filter((c) => c.status !== "pass")
    .sort((a, b) => (a.status === b.status ? b.weight - a.weight : a.status === "fail" ? -1 : 1))
    .slice(0, 3);

  return { score, grade, categories, topFixes };
}
