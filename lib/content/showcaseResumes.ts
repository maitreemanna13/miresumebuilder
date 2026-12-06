import type { Resume } from "@/lib/schema/resume";
import { exampleToResume, getResumeExample } from "@/lib/content/resumeExamples";

/**
 * Fuller versions of the resume examples, used only to draw the homepage
 * showcase images (see scripts/showcase). The examples are deliberately short;
 * these add the languages, awards and credentials a real resume at that level
 * would carry, so each preview fills its page.
 *
 * Every person, employer and figure is fictional. Employers follow the
 * examples' "Example …" naming so none can be mistaken for a real company.
 */
type Extras = {
  location?: string;
  languages: [string, string][];
  awards?: { name: string; issuer: string; date: string; description?: string }[];
  certifications?: { name: string; issuer: string; date: string }[];
};

const EXTRAS: Record<string, Extras> = {
  "project-manager": {
    languages: [["English", "Fluent"], ["Hindi", "Native"], ["Kannada", "Conversational"]],
    awards: [
      {
        name: "Programme of the Year",
        issuer: "Example Retail Group",
        date: "2023",
        description: "For delivering the point-of-sale rollout across 200 stores ahead of the festive season.",
      },
    ],
  },
  "business-analyst": {
    languages: [["English", "Fluent"], ["Hindi", "Native"], ["Marathi", "Fluent"]],
    certifications: [
      { name: "Certified Business Analysis Professional (CBAP)", issuer: "IIBA", date: "2024" },
      { name: "Professional Scrum Product Owner I", issuer: "Scrum.org", date: "2022" },
    ],
    awards: [{ name: "Customer Impact Award", issuer: "Example Finance Technology Pvt. Ltd.", date: "2024" }],
  },
  "data-architect": {
    languages: [["English", "Fluent"], ["Tamil", "Native"], ["Hindi", "Fluent"]],
    awards: [
      {
        name: "Data Leadership Award",
        issuer: "Example Private Bank Ltd.",
        date: "2023",
        description: "For the enterprise data catalogue adopted by every business unit.",
      },
    ],
  },
  "engineering-manager": {
    languages: [["English", "Fluent"], ["Malayalam", "Native"], ["Hindi", "Fluent"]],
    certifications: [{ name: "AWS Certified Solutions Architect – Associate", issuer: "Amazon Web Services", date: "2021" }],
    awards: [
      {
        name: "Engineering Leader of the Year",
        issuer: "Example Fintech Pvt. Ltd.",
        date: "2024",
        description: "For growing the lending platform team while cutting production incidents.",
      },
    ],
  },
  "financial-analyst": {
    languages: [["English", "Fluent"], ["Hindi", "Native"]],
    certifications: [
      { name: "CFA Level II candidate", issuer: "CFA Institute", date: "2025" },
      { name: "Financial Modelling & Valuation Analyst (FMVA)", issuer: "Corporate Finance Institute", date: "2023" },
    ],
  },
  "senior-data-engineer": {
    languages: [["English", "Fluent"], ["Hindi", "Native"], ["Marathi", "Conversational"]],
    certifications: [
      { name: "Databricks Certified Data Engineer Professional", issuer: "Databricks", date: "2024" },
      { name: "AWS Certified Data Engineer – Associate", issuer: "Amazon Web Services", date: "2023" },
    ],
  },
  "career-change": {
    // No languages: the page is full, and the heading would be left alone at its foot.
    languages: [],
    awards: [
      {
        name: "Best Teacher Award",
        issuer: "Example International School",
        date: "2022",
        description: "For the blended-learning science programme used across the middle school.",
      },
    ],
  },
  "career-gap": {
    languages: [["English", "Fluent"], ["Urdu", "Native"], ["Hindi", "Fluent"], ["Telugu", "Conversational"]],
    awards: [{ name: "Marketing Team of the Year", issuer: "Example SaaS Pvt. Ltd.", date: "2022" }],
  },
  "digital-marketing": {
    location: "Chennai",
    languages: [["English", "Fluent"], ["Tamil", "Native"], ["Hindi", "Conversational"]],
    certifications: [
      { name: "Google Ads Search Certification", issuer: "Google", date: "2025" },
      { name: "Google Analytics Certification", issuer: "Google", date: "2024" },
    ],
    awards: [{ name: "Growth Champion", issuer: "Example D2C Brand", date: "2024" }],
  },
};

/** A showcase resume for an example: its fictional person's name, plus the extras above. */
export function showcaseResume(slug: string): Resume {
  const example = getResumeExample(slug);
  if (!example) throw new Error(`Unknown resume example: ${slug}`);
  const base = exampleToResume(example);
  const extras = EXTRAS[slug];
  const handle = example.sampleName.toLowerCase().replace(/[^a-z ]/g, "").trim().replace(/\s+/g, ".");
  return {
    ...base,
    contact: {
      ...base.contact,
      fullName: example.sampleName,
      email: `${handle}@example.com`,
      linkedin: `https://linkedin.com/in/${handle.replace(/\./g, "-")}`,
      ...(extras?.location ? { location: extras.location } : {}),
    },
    certifications: [
      ...base.certifications,
      ...(extras?.certifications ?? []).map((c, i) => ({ id: `sc-${slug}-${i}`, name: c.name, issuer: c.issuer, date: c.date })),
    ],
    awards: [...base.awards, ...(extras?.awards ?? []).map((a, i) => ({ id: `sa-${slug}-${i}`, ...a }))],
    languages: (extras?.languages ?? []).map(([name, proficiency], i) => ({ id: `sl-${slug}-${i}`, name, proficiency })),
  };
}
