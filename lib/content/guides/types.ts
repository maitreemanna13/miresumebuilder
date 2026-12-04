// Career guides at /career-guides/[slug]. Written for job seekers, mostly in
// India. Rules: say only what's true and useful, no invented statistics about
// ATS or recruiters, no promises about interviews. Examples use fictional
// people and figures, labelled as illustrative where they appear.

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "example"; label?: string; before: string; after: string }
  | { type: "tip"; text: string };

export interface GuideSection {
  heading: string;
  blocks: GuideBlock[];
}

export interface Guide {
  slug: string;
  title: string;
  /** Shorter title for search results, if the H1 is long. */
  metaTitle?: string;
  description: string;
  /** ISO dates. */
  published: string;
  updated: string;
  intro: string;
  takeaways: string[];
  sections: GuideSection[];
  relatedGuides: string[];
  relatedExamples: string[];
  /** Tool or landing page that fits the guide. */
  cta: { label: string; href: string };
}
