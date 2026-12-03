// Gallery metadata for each template: profession fit, experience level and
// layout. Kept separate from registry.ts (which holds the render code) so
// marketing pages can import it without pulling in react-pdf.
//
// `layout` was determined from each template's source: "two-column" means
// the body is split into side-by-side columns (sidebar or split layout).
// Single-column layouts without a photo are the safest choice for
// Applicant Tracking Systems, which read text top-to-bottom.

export type Layout = "single-column" | "two-column";
export type Profession = "technology" | "business" | "creative" | "healthcare-education";
export type Level = "fresher" | "mid" | "senior";
export type Style = "traditional" | "modern" | "creative";

export interface TemplateMeta {
  layout: Layout;
  photo: boolean;
  style: Style;
  professions: Profession[];
  levels: Level[];
}

const ALL_LEVELS: Level[] = ["fresher", "mid", "senior"];
const ALL_PROFESSIONS: Profession[] = ["technology", "business", "creative", "healthcare-education"];

function meta(
  layout: Layout,
  photo: boolean,
  style: Style,
  professions: Profession[] = ALL_PROFESSIONS,
  levels: Level[] = ALL_LEVELS
): TemplateMeta {
  return { layout, photo, style, professions, levels };
}

export const TEMPLATE_CATALOG: Record<string, TemplateMeta> = {
  classic: meta("single-column", false, "traditional", ["business", "healthcare-education", "technology"]),
  "modern-sidebar": meta("two-column", true, "modern", ["technology", "creative", "business"], ["fresher", "mid"]),
  minimal: meta("single-column", false, "modern"),
  executive: meta("single-column", false, "traditional", ["business", "healthcare-education"], ["senior"]),
  "compact-technical": meta("single-column", false, "modern", ["technology"], ["mid", "senior"]),
  "bold-header": meta("single-column", true, "modern", ["creative", "business", "technology"], ["fresher", "mid"]),
  "right-sidebar": meta("two-column", true, "traditional", ["business", "healthcare-education"], ["mid", "senior"]),
  timeline: meta("single-column", false, "modern", ALL_PROFESSIONS, ["mid", "senior"]),
  "two-column-balanced": meta("two-column", false, "modern", ["technology", "business"], ["mid", "senior"]),
  "creative-photo": meta("two-column", true, "creative", ["creative"], ["fresher", "mid"]),
  "banner-two-column": meta("single-column", false, "modern", ["business", "technology"]),
  "skill-tags": meta("single-column", false, "modern", ["technology", "creative"], ["fresher", "mid"]),
  "soft-card": meta("single-column", false, "modern", ["creative", "healthcare-education"], ["fresher", "mid"]),
  monogram: meta("single-column", false, "creative", ["creative", "business"]),
  "underline-accent": meta("single-column", false, "modern", ["technology", "business"]),
  ribbon: meta("single-column", false, "creative", ["creative", "healthcare-education"], ["fresher", "mid"]),
  "color-block": meta("single-column", false, "creative", ["creative", "business"], ["fresher", "mid"]),
  "split-header": meta("single-column", false, "modern", ["technology", "business"]),
  "pastel-page": meta("single-column", true, "creative", ["creative", "healthcare-education"], ["fresher", "mid"]),
  "bordered-frame": meta("single-column", false, "traditional", ["business", "healthcare-education"], ["mid", "senior"]),
  "three-column": meta("two-column", false, "creative", ["creative", "technology"], ["fresher", "mid"]),
  "boxed-photo": meta("single-column", true, "modern", ["business", "healthcare-education"], ["fresher", "mid"]),
  "dashed-divider": meta("single-column", false, "modern", ["technology", "business"], ["fresher", "mid"]),
  "overlap-photo": meta("single-column", true, "creative", ["creative"], ["fresher", "mid"]),
  nameplate: meta("two-column", true, "traditional", ["business", "healthcare-education"], ["mid", "senior"]),
  "contact-strip": meta("single-column", false, "modern", ["technology", "business"]),
  "soft-sidebar": meta("two-column", true, "modern", ["healthcare-education", "creative"], ["fresher", "mid"]),
  "photo-card-sidebar": meta("two-column", true, "creative", ["creative", "business"], ["fresher", "mid"]),
  "photo-minimal": meta("single-column", true, "modern", ALL_PROFESSIONS, ["fresher", "mid"]),
  "framed-card": meta("two-column", false, "creative", ["creative", "business"], ["mid", "senior"]),
  "blush-header": meta("two-column", true, "creative", ["creative", "healthcare-education"], ["fresher", "mid"]),
  "centered-serif": meta("single-column", false, "traditional", ["business", "healthcare-education"], ["mid", "senior"]),
  "emblem-frame": meta("two-column", false, "creative", ["creative", "business"], ["mid", "senior"]),
  "underline-sidebar": meta("two-column", false, "modern", ["technology", "business"]),
  "contact-bar": meta("single-column", false, "modern", ["technology", "business", "healthcare-education"]),
  "contact-bar-photo": meta("single-column", true, "modern", ["business", "healthcare-education"], ["fresher", "mid"]),
  "navy-banner-sidebar": meta("two-column", false, "traditional", ["business", "technology"], ["mid", "senior"]),
  "blush-sidebar": meta("two-column", false, "creative", ["creative", "healthcare-education"], ["fresher", "mid"]),
  "slate-header-band": meta("single-column", true, "modern", ["business", "technology"], ["mid", "senior"]),
  "teal-split-column": meta("two-column", false, "modern", ["technology", "creative"], ["fresher", "mid"]),
  "chip-sidebar": meta("two-column", false, "modern", ["technology", "creative"], ["fresher", "mid"]),
};

const FALLBACK: TemplateMeta = meta("two-column", false, "modern");

export function getTemplateMeta(id: string): TemplateMeta {
  return TEMPLATE_CATALOG[id] ?? FALLBACK;
}

/** Single-column and photo-free — the most reliable layout for ATS parsing. */
export function isAtsSafe(id: string): boolean {
  const m = getTemplateMeta(id);
  return m.layout === "single-column" && !m.photo;
}

export const PROFESSION_LABELS: Record<Profession, string> = {
  technology: "Technology & IT",
  business: "Business, Finance & Sales",
  creative: "Design & Marketing",
  "healthcare-education": "Healthcare & Education",
};

export const LEVEL_LABELS: Record<Level, string> = {
  fresher: "Student / Fresher",
  mid: "Mid-level",
  senior: "Senior / Executive",
};

export const LAYOUT_LABELS: Record<Layout, string> = {
  "single-column": "Single column",
  "two-column": "Two column",
};

/**
 * The closest ATS-safe alternative to `currentId`: same visual style when
 * possible, falling back to Classic.
 */
export function suggestAtsSafeTemplate(currentId: string): string {
  if (isAtsSafe(currentId)) return currentId;
  const style = getTemplateMeta(currentId).style;
  const safe = Object.keys(TEMPLATE_CATALOG).filter(isAtsSafe);
  return safe.find((id) => TEMPLATE_CATALOG[id].style === style) ?? "classic";
}

// Browsable collections for the gallery and homepage. Most are derived from
// the metadata above, so new templates join the right collections
// automatically; "minimalist" and "career-transition" are curated by eye.
export type CollectionId =
  | "classic"
  | "modern"
  | "executive"
  | "minimalist"
  | "ats-friendly"
  | "fresher"
  | "creative"
  | "technology"
  | "career-transition";

const MINIMALIST = new Set([
  "minimal",
  "classic",
  "centered-serif",
  "underline-accent",
  "contact-bar",
  "dashed-divider",
  "split-header",
  "compact-technical",
]);

// Layouts that put skills where a recruiter sees them first (sidebar or
// skill block near the top) — useful when job titles don't tell the story.
const CAREER_TRANSITION = new Set([
  "skill-tags",
  "chip-sidebar",
  "two-column-balanced",
  "underline-sidebar",
  "teal-split-column",
  "navy-banner-sidebar",
]);

export const TEMPLATE_COLLECTIONS: {
  id: CollectionId;
  label: string;
  description: string;
  includes: (id: string) => boolean;
}[] = [
  { id: "classic", label: "Classic", description: "Traditional layouts that suit any industry.", includes: (id) => getTemplateMeta(id).style === "traditional" },
  { id: "modern", label: "Modern", description: "Clean, contemporary designs.", includes: (id) => getTemplateMeta(id).style === "modern" },
  {
    id: "executive",
    label: "Executive",
    description: "Understated layouts for senior roles.",
    includes: (id) => getTemplateMeta(id).levels.includes("senior") && getTemplateMeta(id).style !== "creative",
  },
  { id: "minimalist", label: "Minimalist", description: "Quiet typography with nothing extra.", includes: (id) => MINIMALIST.has(id) },
  { id: "ats-friendly", label: "ATS-friendly", description: "Single column, no photo — easiest for job portals to read.", includes: isAtsSafe },
  { id: "fresher", label: "Fresher", description: "Good for students and first jobs.", includes: (id) => getTemplateMeta(id).levels.includes("fresher") },
  { id: "creative", label: "Creative", description: "Expressive designs for design and marketing roles.", includes: (id) => getTemplateMeta(id).style === "creative" },
  { id: "technology", label: "Technology", description: "Suited to engineering, data and IT roles.", includes: (id) => getTemplateMeta(id).professions.includes("technology") },
  {
    id: "career-transition",
    label: "Career transition",
    description: "Put transferable skills up front.",
    includes: (id) => CAREER_TRANSITION.has(id),
  },
];

export function isCollectionId(value: unknown): value is CollectionId {
  return TEMPLATE_COLLECTIONS.some((c) => c.id === value);
}
