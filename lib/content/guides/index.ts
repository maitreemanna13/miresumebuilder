import type { Guide, GuideBlock } from "./types";
import { ESSENTIAL_GUIDES } from "./essentials";
import { WRITING_GUIDES } from "./writing";
import { CAREER_STAGE_GUIDES } from "./careerStage";
import { BEGINNER_GUIDES } from "./beginners";

export type { Guide, GuideBlock, GuideSection } from "./types";

export const GUIDES: Guide[] = [...ESSENTIAL_GUIDES, ...WRITING_GUIDES, ...CAREER_STAGE_GUIDES, ...BEGINNER_GUIDES];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

function blockText(b: GuideBlock): string {
  if (b.type === "list") return b.items.join(" ");
  if (b.type === "example") return `${b.before} ${b.after}`;
  return b.text;
}

/** About 200 words a minute, rounded up. */
export function readingMinutes(g: Guide): number {
  const text = [g.intro, ...g.takeaways, ...g.sections.flatMap((s) => [s.heading, ...s.blocks.map(blockText)])].join(" ");
  return Math.max(1, Math.ceil(text.split(/\s+/).length / 200));
}

export function sectionId(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Guides that suit a resume example's category, for its "More help" links. */
export const GUIDES_FOR_CATEGORY: Record<string, string[]> = {
  software: ["ats-friendly-resume", "quantify-resume-achievements"],
  data: ["quantify-resume-achievements", "tailor-resume-to-job-description"],
  engineering: ["quantify-resume-achievements", "ats-friendly-resume"],
  construction: ["quantify-resume-achievements", "resume-for-experienced-professionals"],
  manufacturing: ["quantify-resume-achievements", "ats-friendly-resume"],
  healthcare: ["write-professional-summary", "resume-mistakes-to-avoid"],
  education: ["write-professional-summary", "resume-mistakes-to-avoid"],
  finance: ["quantify-resume-achievements", "resume-mistakes-to-avoid"],
  hr: ["quantify-resume-achievements", "tailor-resume-to-job-description"],
  "sales-marketing": ["quantify-resume-achievements", "tailor-resume-to-job-description"],
  business: ["resume-for-experienced-professionals", "senior-manager-resume"],
  "admin-ops": ["write-resume-without-ai", "quantify-resume-achievements"],
  "retail-hospitality": ["write-resume-without-ai", "quantify-resume-achievements"],
  logistics: ["quantify-resume-achievements", "tailor-resume-to-job-description"],
  legal: ["write-professional-summary", "one-page-vs-two-page-resume"],
  creative: ["tailor-resume-to-job-description", "resume-mistakes-to-avoid"],
  "customer-service": ["quantify-resume-achievements", "tailor-resume-to-job-description"],
  "skilled-trades": ["write-resume-without-ai", "resume-mistakes-to-avoid"],
  "early-career": ["fresher-resume-preparation", "one-page-vs-two-page-resume"],
  "career-change": ["explain-career-gap", "write-professional-summary"],
};
