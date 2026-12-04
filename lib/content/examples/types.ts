// Content model for /resume-examples/[slug]. Every person, employer and
// figure is fictional and illustrative — the page says so. Keep the copy
// original and specific to the role: no shared boilerplate between pages.

export type ExampleCategory =
  | "software"
  | "data"
  | "business"
  | "finance"
  | "early-career"
  | "career-change"
  | "people-service"
  | "healthcare-education";

export const EXAMPLE_CATEGORIES: { id: ExampleCategory; label: string }[] = [
  { id: "software", label: "Software and cloud" },
  { id: "data", label: "Data and analytics" },
  { id: "business", label: "Business and management" },
  { id: "finance", label: "Finance and accounting" },
  { id: "early-career", label: "Freshers and graduates" },
  { id: "career-change", label: "Career changes and returns" },
  { id: "people-service", label: "Sales, marketing, HR and support" },
  { id: "healthcare-education", label: "Healthcare and education" },
];

export interface ExampleRole {
  role: string;
  company: string;
  location: string;
  start: string;
  /** Omitted for a current role. */
  end?: string;
  bullets: string[];
}

export interface ResumeExample {
  slug: string;
  category: ExampleCategory;
  title: string;
  shortTitle: string;
  role: string;
  /** Fictional person shown on the sample resume. */
  sampleName: string;
  metaDescription: string;
  intro: string;
  summary: string;
  experience: ExampleRole;
  previousExperience?: ExampleRole;
  projects?: { name: string; bullets: string[] }[];
  certifications?: { name: string; issuer: string; year: string }[];
  skills: { label: string; items: string[] }[];
  education: { degree: string; field: string; institution: string; end: string };
  keywords: string[];
  tips: string[];
  templates: string[];
  /** Profession-specific advice, two to four short sections. */
  guidance: { heading: string; text: string }[];
  /** Summaries for different levels or angles. */
  summaryExamples: { label: string; text: string }[];
  /** Weak bullet rewritten as a strong one. */
  bulletExamples: { before: string; after: string }[];
  mistakes: string[];
  /** Slugs of related examples. */
  related: string[];
}

/** The fields added after the first ten examples were published. */
export type ExampleExtras = Pick<
  ResumeExample,
  "category" | "sampleName" | "guidance" | "summaryExamples" | "bulletExamples" | "mistakes" | "related"
> &
  Partial<Pick<ResumeExample, "previousExperience" | "projects" | "certifications">>;
