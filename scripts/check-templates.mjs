// Checks that the lightweight template lists still match the template
// registry, and that the homepage Signature Collection is valid.
//
//   npm run check:templates
//
// Marketing pages use templates/names.ts and templates/catalog.ts instead of
// the registry so they don't load the PDF engine; those copies must stay in
// step with templates/registry.ts. Exits non-zero on any problem.
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const { TEMPLATES } = await import("@/templates/registry");
const { TEMPLATE_NAMES, TEMPLATE_LIST, FIXED_COLOUR_TEMPLATES } = await import("@/templates/names");
const { TEMPLATE_CATALOG, getTemplateMeta } = await import("@/templates/catalog");
const { ACCENT_COLORS } = await import("@/templates/shared/colorPalette");
const { RESUME_EXAMPLES } = await import("@/lib/content/resumeExamples");
const { EXAMPLE_IMAGE_WIDTHS, exampleImage } = await import("@/lib/content/exampleImages");
const { SIGNATURE_COLLECTIONS, SHOWCASE_IMAGE_WIDTHS, showcaseImageName } = await import("@/lib/content/signatureCollection");

const problems = [];
const fail = (msg) => problems.push(msg);

// names.ts mirrors the registry: same ids, names and order.
const registryList = TEMPLATES.map((t) => `${t.id}:${t.name}`).join(", ");
const namesList = TEMPLATE_LIST.map((t) => `${t.id}:${t.name}`).join(", ");
if (registryList !== namesList) fail(`templates/names.ts doesn't match the registry (ids, names or order).`);
if (Object.keys(TEMPLATE_NAMES).length !== TEMPLATES.length) fail(`TEMPLATE_NAMES has ${Object.keys(TEMPLATE_NAMES).length} entries; the registry has ${TEMPLATES.length}.`);

const fixed = TEMPLATES.filter((t) => !t.supportsAccentColor).map((t) => t.id).sort().join(",");
if (fixed !== [...FIXED_COLOUR_TEMPLATES].sort().join(",")) fail(`FIXED_COLOUR_TEMPLATES should be [${fixed}].`);

for (const t of TEMPLATES) if (!TEMPLATE_CATALOG[t.id]) fail(`templates/catalog.ts has no entry for "${t.id}".`);

// The Signature Collection.
const palette = new Set(ACCENT_COLORS.map((c) => c.value));
const examples = new Set(RESUME_EXAMPLES.map((e) => e.slug));
const featured = new Set();
for (const c of SIGNATURE_COLLECTIONS) {
  if (c.slots.length !== 3) fail(`${c.name}: needs exactly 3 templates.`);
  for (const slot of c.slots) {
    const where = `${c.name} / ${slot.templateId}`;
    if (!TEMPLATE_NAMES[slot.templateId]) {
      fail(`${where}: unknown template.`);
      continue;
    }
    if (featured.has(slot.templateId)) fail(`${where}: featured more than once.`);
    featured.add(slot.templateId);
    if (getTemplateMeta(slot.templateId).photo) fail(`${where}: has a photo slot, which would show a placeholder face.`);
    if (slot.accentColor && !palette.has(slot.accentColor)) fail(`${where}: accent ${slot.accentColor} isn't in the editor palette.`);
    if (slot.accentColor && FIXED_COLOUR_TEMPLATES.includes(slot.templateId)) fail(`${where}: this template's colours are fixed.`);
    if (!examples.has(slot.example)) fail(`${where}: unknown resume example "${slot.example}".`);
    for (const w of SHOWCASE_IMAGE_WIDTHS) {
      const file = `public/showcase/${showcaseImageName(slot)}-${w}.webp`;
      if (!existsSync(ROOT + file)) fail(`${where}: missing ${file} (run npm run showcase:render).`);
    }
    if (!existsSync(`${ROOT}public/showcase/${slot.example}.json`)) fail(`${where}: missing public/showcase/${slot.example}.json (run npm run showcase:render).`);
  }
}

// Resume examples: unique slugs, real related links and templates, preview images.
const seenSlugs = new Set();
for (const e of RESUME_EXAMPLES) {
  if (seenSlugs.has(e.slug)) fail(`example ${e.slug}: duplicate slug.`);
  seenSlugs.add(e.slug);
  for (const r of e.related) if (!examples.has(r)) fail(`example ${e.slug}: related "${r}" isn't an example.`);
  for (const t of e.templates) if (!TEMPLATE_NAMES[t]) fail(`example ${e.slug}: unknown template "${t}".`);
  if (e.templates.every((t) => getTemplateMeta(t).photo)) fail(`example ${e.slug}: needs a recommended template without a photo slot.`);
  for (const w of EXAMPLE_IMAGE_WIDTHS) {
    if (!existsSync(ROOT + "public" + exampleImage(e.slug, w))) fail(`example ${e.slug}: missing preview image (run npm run examples:render -- ${e.slug}).`);
  }
}

const { FEATURED_PROFESSIONS, HOME_PREVIEW_SLUGS } = await import("@/lib/content/featuredProfessions");
for (const f of FEATURED_PROFESSIONS) if (!examples.has(f.slug)) fail(`featured profession "${f.slug}" isn't an example.`);
for (const slug of HOME_PREVIEW_SLUGS) if (!examples.has(slug)) fail(`homepage preview "${slug}" isn't an example.`);

if (problems.length) {
  console.error(problems.map((p) => `✗ ${p}`).join("\n"));
  process.exit(1);
}
console.log(`✓ ${TEMPLATES.length} templates in step with the registry; ${featured.size} showcase templates valid; ${RESUME_EXAMPLES.length} resume examples valid.`);
