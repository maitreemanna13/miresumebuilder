// Draws the homepage Signature Collection previews from the real templates.
// Check the result with `npm run check:templates`.
//
//   npm run showcase:render
//
// For every slot in lib/content/signatureCollection.ts: render the template
// with its showcase resume through react-pdf (exactly what a download
// produces), rasterise page 1 with pdf.js, and save WebP files at each width
// in SHOWCASE_IMAGE_WIDTHS to public/showcase/, plus the resume itself as
// <example>.json (the preview dialog redraws it live when a visitor picks
// another colour). Files that no slot uses any more are deleted. Run it after changing the collection, a featured
// template, or the showcase resumes, and commit the images.
import { mkdirSync, writeFileSync, readdirSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const OUT = ROOT + "public/showcase/";
const require = createRequire(ROOT + "package.json");
const React = require("react");
const sharp = require("sharp");
const { renderToBuffer } = await import(pathToFileURL(require.resolve("@react-pdf/renderer")).href);
const pdfjs = await import(pathToFileURL(require.resolve("pdfjs-dist/legacy/build/pdf.mjs")).href);
const { getTemplate } = await import("@/templates/registry");
const { resumeForOutput } = await import("@/lib/schema/resume");
const { showcaseResume } = await import("@/lib/content/showcaseResumes");
const { SIGNATURE_COLLECTIONS, SHOWCASE_IMAGE_WIDTHS, showcaseImageName } = await import("@/lib/content/signatureCollection");

// Rasterise once at the largest width (Letter is 612pt wide), then downscale.
const MAX_WIDTH = Math.max(...SHOWCASE_IMAGE_WIDTHS);
const SCALE = MAX_WIDTH / 612;

mkdirSync(OUT, { recursive: true });
const keep = new Set();

for (const collection of SIGNATURE_COLLECTIONS) {
  for (const slot of collection.slots) {
    const name = showcaseImageName(slot);
    const template = getTemplate(slot.templateId);
    if (template.id !== slot.templateId) throw new Error(`Unknown template: ${slot.templateId}`);
    const resume = resumeForOutput(showcaseResume(slot.example));
    const json = `${slot.example}.json`;
    if (!keep.has(json)) {
      writeFileSync(OUT + json, JSON.stringify(resume));
      keep.add(json);
    }
    const pdf = await renderToBuffer(React.createElement(template.Document, { resume, accentColor: slot.accentColor }));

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
    await task.destroy();

    for (const width of SHOWCASE_IMAGE_WIDTHS) {
      const file = `${name}-${width}.webp`;
      const webp = await sharp(png).resize({ width }).webp({ quality: 84, smartSubsample: true }).toBuffer();
      writeFileSync(OUT + file, webp);
      keep.add(file);
      console.log(`${file.padEnd(64)} ${Math.round(webp.length / 1024)} KB${doc.numPages > 1 ? `  (page 1 of ${doc.numPages})` : ""}`);
    }
  }
}

for (const file of readdirSync(OUT)) {
  if ((file.endsWith(".webp") || file.endsWith(".json")) && !keep.has(file)) {
    rmSync(OUT + file);
    console.log(`removed ${file}`);
  }
}
