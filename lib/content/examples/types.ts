// Content model for /resume-examples/[slug]. Every person, employer and
// figure is fictional and illustrative — the page says so. Keep the copy
// original and specific to the role: no shared boilerplate between pages.

/** The industry an example belongs to; the library's industry filter. */
export type ExampleCategory =
  | "software"
  | "data"
  | "engineering"
  | "construction"
  | "manufacturing"
  | "healthcare"
  | "education"
  | "finance"
  | "hr"
  | "sales-marketing"
  | "business"
  | "admin-ops"
  | "retail-hospitality"
  | "logistics"
  | "legal"
  | "creative"
  | "customer-service"
  | "skilled-trades"
  | "early-career"
  | "career-change";

export const EXAMPLE_CATEGORIES: { id: ExampleCategory; label: string }[] = [
  { id: "engineering", label: "Core engineering" },
  { id: "construction", label: "Construction and real estate" },
  { id: "manufacturing", label: "Manufacturing and production" },
  { id: "software", label: "Software and cloud" },
  { id: "data", label: "Data and analytics" },
  { id: "healthcare", label: "Healthcare" },
  { id: "education", label: "Education and teaching" },
  { id: "finance", label: "Finance, banking and accounting" },
  { id: "hr", label: "Human resources" },
  { id: "sales-marketing", label: "Sales and marketing" },
  { id: "business", label: "Business and management" },
  { id: "admin-ops", label: "Administration and operations" },
  { id: "retail-hospitality", label: "Retail and hospitality" },
  { id: "logistics", label: "Logistics and supply chain" },
  { id: "legal", label: "Legal" },
  { id: "creative", label: "Creative and design" },
  { id: "customer-service", label: "Customer service" },
  { id: "skilled-trades", label: "Skilled trades" },
  { id: "early-career", label: "Freshers and graduates" },
  { id: "career-change", label: "Career changes and restarts" },
];

/** Career stage the sample resume is written for. */
export type ExperienceLevel = "fresher" | "experienced" | "senior" | "manager";

export const EXPERIENCE_LEVELS: { id: ExperienceLevel; label: string; hint: string }[] = [
  { id: "fresher", label: "Fresher", hint: "0–1 years" },
  { id: "experienced", label: "Experienced", hint: "2–6 years" },
  { id: "senior", label: "Senior", hint: "7+ years" },
  { id: "manager", label: "Manager", hint: "Leads a team" },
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
  level: ExperienceLevel;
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
  /** Internships, workshops and courses that aren't certifications. */
  training?: { name: string; issuer: string; year: string }[];
  awards?: { name: string; issuer: string; year: string; description?: string }[];
  skills: { label: string; items: string[] }[];
  education: { degree: string; field: string; institution: string; end: string; detail?: string };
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
  /** How the resume changes at each career stage. */
  levelAdvice?: { level: ExperienceLevel; text: string }[];
  /** Questions people ask about this resume; shown with FAQ structured data. */
  faq?: { q: string; a: string }[];
  /** Shown in the library's "Popular professions" group. */
  popular?: boolean;
  /** ISO date the example was published; drives "Recently added". */
  added?: string;
}

/** The fields added after the first ten examples were published. */
export type ExampleExtras = Pick<
  ResumeExample,
  "category" | "level" | "sampleName" | "guidance" | "summaryExamples" | "bulletExamples" | "mistakes" | "related"
> &
  Partial<Pick<ResumeExample, "previousExperience" | "projects" | "certifications" | "popular">>;
