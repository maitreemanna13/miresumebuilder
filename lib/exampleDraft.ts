import type { Resume } from "@/lib/schema/resume";

// A resume started from a resume example carries the example's fictional
// person, employers and figures. These helpers track which of those sample
// fields the user hasn't replaced yet, so the editor can point them out and
// the download can warn before fictional content ends up on a real resume.
// Everything here runs in the browser on the user's own resume; nothing is
// sent anywhere.

/** The editor sections a sample field can live in. */
export type SampleSection =
  | "contact"
  | "summary"
  | "experience"
  | "education"
  | "skills"
  | "projects"
  | "certifications"
  | "awards"
  | "custom";

export interface SampleField {
  /** Stable for the life of the entry (entry ids survive edits and reordering). */
  key: string;
  label: string;
  section: SampleSection;
  /** The field still counts as sample while it shares any of these values. */
  values: string[];
  /** Skills are often true as written, so they're a reminder, not a warning. */
  soft?: boolean;
}

/** Where a draft came from: the example and its sample values at the start. */
export interface ExampleOrigin {
  slug: string;
  title: string;
  fields: SampleField[];
}

const clean = (values: (string | undefined)[]) => values.map((v) => (v ?? "").trim()).filter((v) => v.length > 0);

/** Does the resume hold anything the user would lose if it were replaced? */
export function resumeHasContent(r: Resume): boolean {
  const name = r.contact.fullName.trim();
  return Boolean(
    (name && name !== "Your Name") ||
      r.summary.trim() ||
      r.experience.length ||
      r.education.length ||
      r.skills.length ||
      r.projects.length ||
      r.certifications.length ||
      r.awards.length ||
      r.languages.length ||
      r.customSection.items.length
  );
}

/** Every sample-bearing field of a resume, keyed so a later copy can be compared. */
export function sampleFieldsOf(r: Resume): SampleField[] {
  const fields: SampleField[] = [
    { key: "contact:name", label: "Your name", section: "contact", values: clean([r.contact.fullName]) },
    { key: "contact:email", label: "Email", section: "contact", values: clean([r.contact.email]) },
    { key: "contact:phone", label: "Phone", section: "contact", values: clean([r.contact.phone]) },
    { key: "summary", label: "Summary", section: "summary", values: clean([r.summary]) },
    ...r.experience.flatMap((e): SampleField[] => [
      { key: `exp:${e.id}:employer`, label: `Employer: ${e.company}`, section: "experience", values: clean([e.company]) },
      { key: `exp:${e.id}:bullets`, label: `Achievements: ${e.role}`, section: "experience", values: clean(e.bullets) },
    ]),
    ...r.education.map((e): SampleField => ({
      key: `edu:${e.id}`,
      label: `Education: ${e.institution}`,
      section: "education",
      values: clean([e.institution, ...e.bullets]),
    })),
    ...r.projects.map((p): SampleField => ({ key: `proj:${p.id}`, label: `Project: ${p.name}`, section: "projects", values: clean([p.name, ...p.bullets]) })),
    ...r.certifications.map((c): SampleField => ({ key: `cert:${c.id}`, label: `Certification: ${c.name}`, section: "certifications", values: clean([c.name]) })),
    ...r.awards.map((a): SampleField => ({ key: `award:${a.id}`, label: `Award: ${a.name}`, section: "awards", values: clean([a.name, a.description]) })),
    ...r.customSection.items.map((c): SampleField => ({ key: `custom:${c.id}`, label: `${r.customSection.title || "Custom"}: ${c.title}`, section: "custom", values: clean([c.title]) })),
  ];
  if (r.skills.length) {
    fields.push({
      key: "skills",
      label: "Skills",
      section: "skills",
      values: [JSON.stringify(r.skills.map((s) => [s.label, s.items]))],
      soft: true,
    });
  }
  return fields.filter((f) => f.values.length > 0);
}

export function originFor(slug: string, title: string, draft: Resume): ExampleOrigin {
  return { slug, title, fields: sampleFieldsOf(draft) };
}

/** Sample fields still present, unchanged, in the resume. */
export function unchangedSamples(origin: ExampleOrigin, resume: Resume): SampleField[] {
  const current = new Map(sampleFieldsOf(resume).map((f) => [f.key, f]));
  return origin.fields.filter((f) => {
    const now = current.get(f.key);
    if (!now) return false;
    const original = new Set(f.values);
    return now.values.some((v) => original.has(v));
  });
}

/** How many of the draft's sample fields still exist at all (0 after undo or a new resume). */
export function presentSamples(origin: ExampleOrigin, resume: Resume): number {
  const keys = new Set(sampleFieldsOf(resume).map((f) => f.key));
  return origin.fields.filter((f) => keys.has(f.key)).length;
}

/** The exact sample strings still on the resume, for highlighting form fields. */
export function sampleValueSet(fields: SampleField[]): Set<string> {
  return new Set(fields.filter((f) => !f.soft).flatMap((f) => f.values));
}

/** The guided personalisation steps, in order, and the sections each covers. */
export const PERSONALISE_STEPS: { id: string; label: string; sections: SampleSection[] }[] = [
  { id: "contact", label: "Contact details", sections: ["contact"] },
  { id: "summary", label: "Professional summary", sections: ["summary"] },
  { id: "skills", label: "Skills", sections: ["skills"] },
  { id: "experience", label: "Employment history", sections: ["experience", "projects"] },
  { id: "education", label: "Education and certifications", sections: ["education", "certifications", "awards", "custom"] },
];
