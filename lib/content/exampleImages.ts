// Preview images of each resume example's draft in its recommended template,
// drawn by scripts/examples/render.mjs from the real templates. Kept apart
// from the examples' content so pages can link images without loading it.
export const EXAMPLE_IMAGE_WIDTHS = [400, 800] as const;

/** Public URL of an example's preview image at one of EXAMPLE_IMAGE_WIDTHS. */
export function exampleImage(slug: string, width: (typeof EXAMPLE_IMAGE_WIDTHS)[number]): string {
  return `/examples/${slug}-${width}.webp`;
}

/** srcSet for an example's preview image. */
export function exampleImageSrcSet(slug: string): string {
  return EXAMPLE_IMAGE_WIDTHS.map((w) => `${exampleImage(slug, w)} ${w}w`).join(", ");
}
