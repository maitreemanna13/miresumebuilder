import { EXAMPLE_CATEGORIES, EXPERIENCE_LEVELS } from "./examples/types";
import { RESUME_EXAMPLES, exampleTemplateId, type ResumeExample } from "./resumeExamples";
import { TEMPLATE_NAMES } from "@/templates/names";
import type { ExampleCard } from "@/components/examples/ExampleLibrary";

const CATEGORY_LABEL = new Map(EXAMPLE_CATEGORIES.map((c) => [c.id, c.label]));
const LEVEL_LABEL = new Map(EXPERIENCE_LEVELS.map((l) => [l.id, l.label]));

/** The light card data the library and homepage need (server-side only). */
export function exampleCard(e: ResumeExample): ExampleCard {
  const categoryLabel = CATEGORY_LABEL.get(e.category) ?? e.category;
  const levelLabel = LEVEL_LABEL.get(e.level) ?? e.level;
  return {
    slug: e.slug,
    title: e.title,
    shortTitle: e.shortTitle,
    role: e.role,
    category: e.category,
    categoryLabel,
    level: e.level,
    levelLabel,
    intro: e.intro.length > 200 ? `${e.intro.slice(0, 197).trimEnd()}…` : e.intro,
    search: [e.title, e.role, categoryLabel, levelLabel, ...e.keywords, ...e.skills.map((s) => s.label)].join(" ").toLowerCase(),
    popular: Boolean(e.popular),
    added: e.added,
    templateId: exampleTemplateId(e),
    templateName: TEMPLATE_NAMES[exampleTemplateId(e)] ?? exampleTemplateId(e),
  };
}

export const EXAMPLE_CARDS: ExampleCard[] = RESUME_EXAMPLES.map(exampleCard);
