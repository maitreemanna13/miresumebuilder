// Template id -> display name, without importing any react-pdf code, so
// server-rendered marketing pages stay light. Must match registry.ts
// (checked by `npm run check:templates`).
export const TEMPLATE_NAMES: Record<string, string> = {
  "classic": "Classic",
  "modern-sidebar": "Modern Sidebar",
  "minimal": "Minimal",
  "executive": "Executive",
  "compact-technical": "Compact Technical",
  "bold-header": "Bold Header",
  "right-sidebar": "Right Sidebar",
  "timeline": "Timeline",
  "two-column-balanced": "Two-Column Balanced",
  "creative-photo": "Creative Photo",
  "banner-two-column": "Banner Chip",
  "skill-tags": "Skill Tags",
  "soft-card": "Soft Card",
  "monogram": "Monogram",
  "underline-accent": "Underline Accent",
  "ribbon": "Ribbon",
  "color-block": "Color Block",
  "split-header": "Split Header",
  "pastel-page": "Pastel Page",
  "bordered-frame": "Bordered Frame",
  "three-column": "Three Column",
  "boxed-photo": "Boxed Photo",
  "dashed-divider": "Dashed Divider",
  "overlap-photo": "Overlap Photo",
  "nameplate": "Nameplate",
  "contact-strip": "Contact Strip",
  "soft-sidebar": "Soft Sidebar",
  "photo-card-sidebar": "Photo Card Sidebar",
  "photo-minimal": "Photo Minimal",
  "framed-card": "Framed Card",
  "blush-header": "Blush Header",
  "centered-serif": "Centered Serif",
  "emblem-frame": "Emblem Frame",
  "underline-sidebar": "Underline Sidebar",
  "contact-bar": "Contact Bar",
  "contact-bar-photo": "Contact Bar Photo",
  "navy-banner-sidebar": "Navy Banner Sidebar",
  "blush-sidebar": "Blush Sidebar",
  "slate-header-band": "Slate Header Band",
  "teal-split-column": "Teal Split Column",
  "chip-sidebar": "Chip Sidebar",
};

/** Every template as `{ id, name }`, in gallery order — for lists that don't render a PDF. */
export const TEMPLATE_LIST: { id: string; name: string }[] = Object.entries(TEMPLATE_NAMES).map(([id, name]) => ({ id, name }));

/** Display name for a template id, falling back to the first template like `getTemplate` does. */
export function templateName(id: string): string {
  return TEMPLATE_NAMES[id] ?? TEMPLATE_LIST[0].name;
}

/** Templates whose colours are fixed (registry `supportsAccentColor: false`). Must match registry.ts (checked by `npm run check:templates`). */
export const FIXED_COLOUR_TEMPLATES: readonly string[] = ["classic", "minimal"];
