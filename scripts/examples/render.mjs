// Draws the resume-example preview images from the real templates.
//
//   npm run examples:render            (every example)
//   npm run examples:render -- civil-engineer nurse   (just these)
//
// For every resume example: build the same draft "Use this example" loads,
// render it with the template "Use this example" opens (exampleTemplateId) through react-pdf
// (exactly what a download produces), rasterise page 1 with pdf.js and save
// WebP files at each width in EXAMPLE_IMAGE_WIDTHS to public/examples/.
// Images no example uses any more are deleted on a full run. Run it after
// adding or changing an example, and commit the images.
import { mkdirSync, writeFileSync, readdirSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const OUT = ROOT + "public/examples/";
const require = createRequire(ROOT + "package.json");
const React = require("react");
const sharp = require("sharp");
const { renderToBuffer } = await import(pathToFileURL(require.resolve("@react-pdf/renderer")).href);
const pdfjs = await import(pathToFileURL(require.resolve("pdfjs-dist/legacy/build/pdf.mjs")).href);
const { getTemplate } = await import("@/templates/registry");
const { resumeForOutput } = await import("@/lib/schema/resume");
const { RESUME_EXAMPLES, exampleTemplateId, exampleToResume } = await import("@/lib/content/resumeExamples");
const { EXAMPLE_IMAGE_WIDTHS, exampleImage } = await import("@/lib/content/exampleImages");

const only = new Set(process.argv.slice(2));
const MAX_WIDTH = Math.max(...EXAMPLE_IMAGE_WIDTHS);
const SCALE = MAX_WIDTH / 612;

mkdirSync(OUT, { recursive: true });
const keep = new Set();

for (const example of RESUME_EXAMPLES) {
  for (const width of EXAMPLE_IMAGE_WIDTHS) keep.add(exampleImage(example.slug, width).replace("/examples/", ""));
  if (only.size && !only.has(example.slug)) continue;
  const templateId = exampleTemplateId(example);
  const template = getTemplate(templateId);
  if (template.id !== templateId) throw new Error(`${example.slug}: unknown template ${templateId}`);
  const resume = resumeForOutput(exampleToResume(example));
  const pdf = await renderToBuffer(React.createElement(template.Document, { resume }));

  const task = pdfjs.getDocument({
    data: new Uint8Array(pdf),
    isEvalSupported: false,
    standardFontDataUrl: ROOT + "node_modules/pdfjs-dist/standard_fonts/",
  });
  const doc = await task.promise;
  const page = await doc.getPage(1);
  const viewport = page.getViewport({ scale: SCALE });
  const { canvas, context } = doc.canvasFactory.create(Math.round(viewport.width), Math.round(viewport.height));
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: context, canvas, viewport }).promise;
  const png = canvas.toBuffer("image/png");
  const pages = doc.numPages;
  await task.destroy();

  for (const width of EXAMPLE_IMAGE_WIDTHS) {
    const file = exampleImage(example.slug, width).replace("/examples/", "");
    const webp = await sharp(png).resize({ width }).webp({ quality: 80, smartSubsample: true }).toBuffer();
    writeFileSync(OUT + file, webp);
    console.log(`${file.padEnd(48)} ${templateId.padEnd(20)} ${Math.round(webp.length / 1024)} KB${pages > 1 ? `  (page 1 of ${pages})` : ""}`);
  }
}

if (!only.size) {
  for (const file of readdirSync(OUT)) {
    if (file.endsWith(".webp") && !keep.has(file)) {
      rmSync(OUT + file);
      console.log(`removed ${file}`);
    }
  }
}
