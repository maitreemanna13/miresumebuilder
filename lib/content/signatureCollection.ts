/**
 * The homepage's "Signature Collection": three curated sets of three
 * templates, each drawn with a fictional resume that suits it.
 *
 * To change what's featured, edit this file and run `npm run showcase:render`
 * to redraw the preview images in public/showcase/. The carousel component
 * reads only this list, so it never needs changing.
 *
 * Rules for picks:
 * - No templates with a photo slot: without a real photo they show a grey
 *   placeholder, and we don't use stock photos.
 * - Accent colours come from the editor's palette (templates/shared/colorPalette),
 *   so "Use this template" opens the editor looking the same.
 * - ATS-safe labels come from templates/catalog (isAtsSafe), never from here.
 */
export type ShowcaseSlot = {
  templateId: string;
  /** A palette colour; omit for the template's own default. */
  accentColor?: string;
  /** Resume example whose fictional person fills the preview (see lib/content/showcaseResumes). */
  example: string;
};

export type ShowcaseCollection = {
  id: string;
  name: string;
  description: string;
  /** The centre piece first, then the two shown behind it (left, right). */
  slots: [ShowcaseSlot, ShowcaseSlot, ShowcaseSlot];
};

export const SIGNATURE_COLLECTIONS: ShowcaseCollection[] = [
  {
    id: "signature",
    name: "The Signature Edit",
    description: "Rose, navy and champagne: classic structure with a confident touch of colour.",
    slots: [
      { templateId: "executive", accentColor: "#b76e79", example: "project-manager" },
      { templateId: "navy-banner-sidebar", example: "business-analyst" },
      { templateId: "centered-serif", accentColor: "#8a7968", example: "data-architect" },
    ],
  },
  {
    id: "executive",
    name: "The Executive Edit",
    description: "Charcoal and serif type for senior roles, where restraint reads as authority.",
    slots: [
      { templateId: "bordered-frame", accentColor: "#27272a", example: "engineering-manager" },
      { templateId: "framed-card", example: "financial-analyst" },
      { templateId: "underline-sidebar", example: "senior-data-engineer" },
    ],
  },
  {
    id: "contemporary",
    name: "The Contemporary Edit",
    description: "Lavender, blush and clean editorial lines for modern, creative careers.",
    slots: [
      { templateId: "ribbon", accentColor: "#8b7fc7", example: "career-change" },
      { templateId: "underline-accent", accentColor: "#27272a", example: "career-gap" },
      { templateId: "blush-sidebar", example: "digital-marketing" },
    ],
  },
];

/** File name (without size suffix or extension) of a slot's preview image in public/showcase/. */
export function showcaseImageName(slot: ShowcaseSlot): string {
  return `${slot.templateId}--${(slot.accentColor ?? "default").replace("#", "")}--${slot.example}`;
}

/** Widths the render script produces; the component builds its srcset from these. */
export const SHOWCASE_IMAGE_WIDTHS = [560, 1120] as const;
