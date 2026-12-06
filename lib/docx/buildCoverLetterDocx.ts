import { AlignmentType, BorderStyle, Document, Packer, Paragraph, TextRun } from "docx";
import type { Contact } from "@/lib/schema/resume";
import { letterheadContacts, type CoverLetter } from "@/lib/schema/coverLetter";
import type { PaperSize } from "@/lib/paperSize";

// Word page sizes in twentieths of a point (same as the resume export).
const DOCX_PAGE = {
  A4: { width: 11906, height: 16838 },
  LETTER: { width: 12240, height: 15840 },
} as const;

// One inch margins in twentieths of a point, a common letter default.
const MARGIN = 1440;

/**
 * The cover letter as an editable Word document: a plain, conventional
 * business-letter layout (like the resume's Word export, it favours easy
 * editing over matching the on-screen design), with the accent colour on
 * the letterhead rule.
 *
 * Pass a letter that has been through coverLetterForOutput.
 */
export async function buildCoverLetterDocx(
  letter: CoverLetter,
  sender: Contact,
  paperSize: PaperSize,
  accentColor: string
): Promise<Buffer> {
  const accent = accentColor.replace("#", "");
  const children: Paragraph[] = [
    new Paragraph({ children: [new TextRun({ text: sender.fullName || "Your Name", bold: true, size: 36 })] }),
  ];
  if (sender.headline?.trim()) children.push(new Paragraph({ children: [new TextRun({ text: sender.headline, color: "52525B" })] }));
  const contacts = letterheadContacts(sender);
  children.push(
    new Paragraph({
      children: contacts.length ? [new TextRun({ text: contacts.join("   |   "), size: 19, color: "52525B" })] : [],
      border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: accent, space: 6 } },
      spacing: { after: 360 },
    })
  );

  children.push(new Paragraph({ text: letter.date, spacing: { after: 240 } }));

  const recipientLines = [
    letter.recipientName.trim(),
    letter.recipientTitle.trim(),
    letter.company.trim(),
    ...letter.companyAddress.split("\n").map((l) => l.trim()),
  ].filter(Boolean);
  recipientLines.forEach((line, i) =>
    children.push(
      new Paragraph({
        children: [new TextRun({ text: line, bold: i === 0 })],
        spacing: { after: i === recipientLines.length - 1 ? 240 : 0 },
      })
    )
  );

  if (letter.jobTitle.trim()) {
    children.push(
      new Paragraph({
        children: [new TextRun({ text: `Re: Application for ${letter.jobTitle.trim()}`, bold: true })],
        spacing: { after: 240 },
      })
    );
  }

  children.push(new Paragraph({ text: letter.greeting, spacing: { after: 200 } }));
  for (const p of letter.paragraphs) {
    children.push(
      new Paragraph({ text: p.text.trim(), alignment: AlignmentType.JUSTIFIED, spacing: { after: 200, line: 300 } })
    );
  }
  children.push(new Paragraph({ text: letter.closing, spacing: { before: 120, after: 600 }, keepNext: true }));
  children.push(new Paragraph({ children: [new TextRun({ text: sender.fullName, bold: true })] }));

  const doc = new Document({
    creator: sender.fullName || undefined,
    title: "Cover letter",
    styles: { default: { document: { run: { font: "Calibri", size: 22 } } } },
    sections: [
      {
        properties: {
          page: {
            size: DOCX_PAGE[paperSize],
            margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN },
          },
        },
        children,
      },
    ],
  });
  return Packer.toBuffer(doc);
}
