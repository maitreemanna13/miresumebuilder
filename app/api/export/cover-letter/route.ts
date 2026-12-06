import { NextRequest, NextResponse } from "next/server";
import { createElement } from "react";
import { renderToBuffer } from "@react-pdf/renderer";
import { auth } from "@/auth";
import { ContactSchema } from "@/lib/schema/resume";
import {
  CoverLetterSchema,
  DEFAULT_LETTER_ACCENT,
  coverLetterFileName,
  coverLetterForOutput,
  isCoverLetterDesign,
} from "@/lib/schema/coverLetter";
import { CoverLetterDocument } from "@/templates/coverLetter/CoverLetterDocument";
import { DEFAULT_PAPER_SIZE, isPaperSize, withPaperSize } from "@/templates/shared/ResumePage";
import { buildCoverLetterDocx } from "@/lib/docx/buildCoverLetterDocx";
import { trackDownload } from "@/lib/db/trackDownload";

export const runtime = "nodejs";

const HEX = /^#[0-9a-f]{6}$/i;

/**
 * Downloads a cover letter as PDF or Word. Same rules as the resume
 * downloads (app/api/export/*): editing is open to anyone, downloading
 * needs an account, and each download is counted.
 */
export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Sign in required to download your cover letter." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { format, letter, sender, design, accentColor, paperSize } =
    (body as Record<string, unknown> | null) ?? {};

  if (format !== "pdf" && format !== "docx") {
    return NextResponse.json({ error: "Unknown format" }, { status: 400 });
  }
  const parsedLetter = CoverLetterSchema.safeParse(letter);
  const parsedSender = ContactSchema.safeParse(sender);
  if (!parsedLetter.success || !parsedSender.success) {
    return NextResponse.json({ error: "Invalid cover letter data" }, { status: 400 });
  }

  const output = coverLetterForOutput(parsedLetter.data);
  // The letter never needs the photo; don't carry it into the document.
  const contact = { ...parsedSender.data, photoDataUrl: undefined };
  const accent = typeof accentColor === "string" && HEX.test(accentColor) ? accentColor : DEFAULT_LETTER_ACCENT;
  const size = isPaperSize(paperSize) ? paperSize : DEFAULT_PAPER_SIZE;

  let buffer: Buffer;
  try {
    if (format === "pdf") {
      const element = createElement(CoverLetterDocument, {
        letter: output,
        sender: contact,
        design: isCoverLetterDesign(design) ? design : "classic",
        accentColor: accent,
      }) as unknown as Parameters<typeof renderToBuffer>[0];
      buffer = await withPaperSize(size, () => renderToBuffer(element));
    } else {
      buffer = await buildCoverLetterDocx(output, contact, size, accent);
    }
  } catch {
    return NextResponse.json({ error: `Failed to build ${format === "pdf" ? "PDF" : "Word file"}` }, { status: 500 });
  }

  await trackDownload();

  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      "Content-Type":
        format === "pdf"
          ? "application/pdf"
          : "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "Content-Disposition": `attachment; filename="${coverLetterFileName(contact.fullName, format)}"`,
    },
  });
}
