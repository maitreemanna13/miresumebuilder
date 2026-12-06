import { Document, View, Text, StyleSheet } from "@react-pdf/renderer";
import type { Style } from "@react-pdf/types";
import { ResumePage } from "../shared/ResumePage";
import { registerResumeFonts } from "../shared/fonts";
import type { Contact } from "@/lib/schema/resume";
import {
  DEFAULT_LETTER_ACCENT,
  letterheadContacts,
  type CoverLetter,
  type CoverLetterDesignId,
} from "@/lib/schema/coverLetter";

registerResumeFonts();

/**
 * The cover letter as a react-pdf document: the single source for both the
 * live preview and the PDF download, like the resume templates. Four
 * designs share one layout of letter parts and differ only in their
 * letterhead, type and colour.
 *
 * Pass a letter that has been through coverLetterForOutput (defaults
 * filled in, blank paragraphs dropped).
 */

// Each family lists Lato after it: the built-in PDF fonts (Times, Helvetica)
// and Crimson Text have no ₹ sign, and react-pdf fills missing glyphs from
// the next family in the list.
type Fonts = { regular: string[]; bold: string[]; italic: string[] };

const FONTS: Record<CoverLetterDesignId, Fonts> = {
  classic: { regular: ["Times-Roman", "Lato"], bold: ["Times-Bold", "Lato-Bold"], italic: ["Times-Italic", "Lato"] },
  modern: { regular: ["Helvetica", "Lato"], bold: ["Helvetica-Bold", "Lato-Bold"], italic: ["Helvetica-Oblique", "Lato"] },
  elegant: { regular: ["Crimson Text", "Lato"], bold: ["Crimson Text-Bold", "Lato-Bold"], italic: ["Crimson Text-Italic", "Lato"] },
  minimal: { regular: ["Lato"], bold: ["Lato-Bold"], italic: ["Lato"] },
};

// Crimson Text sets small; nudge it up so every design reads at the same size.
const BODY_SIZE: Record<CoverLetterDesignId, number> = { classic: 11, modern: 10.5, elegant: 12, minimal: 10.5 };

/** Black or white, whichever reads better on the accent (for the Modern band). */
function textOn(hex: string): string {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!m) return "#ffffff";
  const n = parseInt(m[1], 16);
  const lin = (c: number) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  const L = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return L > 0.4 ? "#1f1a1d" : "#ffffff";
}

function buildStyles(design: CoverLetterDesignId, accent: string) {
  const f = FONTS[design];
  const size = BODY_SIZE[design];
  const base: Record<string, Style> = {
    page: { paddingTop: 54, paddingBottom: 54, paddingHorizontal: 60, fontFamily: f.regular, fontSize: size, color: "#1f1a1d" },
    letterhead: { marginBottom: 26 },
    name: { fontFamily: f.bold, fontSize: 21 },
    headline: { fontSize: size - 0.5, color: "#52525b", marginTop: 3 },
    contactLine: { fontSize: size - 1.5, color: "#52525b", marginTop: 6 },
    rule: { borderBottom: `1pt solid ${accent}`, marginTop: 12 },
    // Every text style that sets a lineHeight also sets its fontSize: react-pdf
    // works out line height from the element's own size, falling back to its
    // 18pt default (not the page's size), which would double-space the letter.
    date: { marginBottom: 16 },
    recipient: { marginBottom: 16 },
    recipientLine: { fontSize: size, lineHeight: 1.35 },
    recipientStrong: { fontSize: size, lineHeight: 1.35, fontFamily: f.bold },
    subject: { fontFamily: f.bold, marginBottom: 14 },
    greeting: { marginBottom: 10 },
    paragraph: { fontSize: size, lineHeight: 1.45, marginBottom: 10, textAlign: "justify" },
    closing: { marginTop: 8 },
    signature: { fontFamily: f.bold, marginTop: 26 },
  };

  if (design === "modern") {
    const onAccent = textOn(accent);
    Object.assign(base, {
      // The band bleeds into the page's own padding (negative margins), so a
      // letter that runs to a second page still gets normal top padding there.
      band: { backgroundColor: accent, marginTop: -54, marginHorizontal: -60, paddingHorizontal: 60, paddingTop: 34, paddingBottom: 22 },
      name: { fontFamily: f.bold, fontSize: 22, color: onAccent },
      headline: { fontSize: size, color: onAccent, opacity: 0.85, marginTop: 4 },
      contactLine: { fontSize: size - 1.5, color: "#52525b", marginTop: 12 },
      letterhead: { marginBottom: 28 },
      subject: { fontFamily: f.bold, color: accent, marginBottom: 14 },
    });
  } else if (design === "elegant") {
    Object.assign(base, {
      letterhead: { marginBottom: 28, alignItems: "center" },
      name: { fontFamily: f.regular, fontSize: 26, letterSpacing: 1.5, textAlign: "center" },
      headline: { fontFamily: f.italic, fontSize: size, color: "#52525b", marginTop: 2, textAlign: "center" },
      contactLine: { fontSize: size - 1.5, color: "#52525b", marginTop: 6, textAlign: "center" },
      rule: { borderBottom: `0.75pt solid ${accent}`, marginTop: 12, width: 72 },
      subject: { fontFamily: f.italic, marginBottom: 14 },
    });
  } else if (design === "minimal") {
    Object.assign(base, {
      name: { fontFamily: f.bold, fontSize: 20, color: accent },
      rule: { display: "none" },
      subject: { fontFamily: f.bold, marginBottom: 14 },
    });
  }
  return StyleSheet.create(base);
}

export function CoverLetterDocument({
  letter,
  sender,
  design = "classic",
  accentColor,
}: {
  letter: CoverLetter;
  sender: Contact;
  design?: CoverLetterDesignId;
  accentColor?: string;
}) {
  const styles = buildStyles(design, accentColor ?? DEFAULT_LETTER_ACCENT);
  const contacts = letterheadContacts(sender);
  const separator = design === "elegant" ? "   ·   " : "   |   ";
  const recipientLines = [
    letter.recipientName.trim(),
    letter.recipientTitle.trim(),
    letter.company.trim(),
    ...letter.companyAddress.split("\n").map((l) => l.trim()),
  ].filter(Boolean);
  const subject = letter.jobTitle.trim()
    ? design === "modern"
      ? `Application for ${letter.jobTitle.trim()}`
      : `Re: Application for ${letter.jobTitle.trim()}`
    : "";

  const nameBlock = (
    <>
      <Text style={styles.name}>{sender.fullName || "Your Name"}</Text>
      {sender.headline?.trim() ? <Text style={styles.headline}>{sender.headline}</Text> : null}
    </>
  );

  return (
    <Document title={`Cover letter${sender.fullName ? ` — ${sender.fullName}` : ""}`} author={sender.fullName || undefined}>
      <ResumePage style={styles.page}>
        <View style={styles.letterhead}>
          {design === "modern" ? <View style={styles.band}>{nameBlock}</View> : nameBlock}
          {contacts.length ? <Text style={styles.contactLine}>{contacts.join(separator)}</Text> : null}
          <View style={styles.rule} />
        </View>

        <Text style={styles.date}>{letter.date}</Text>

        {recipientLines.length ? (
          <View style={styles.recipient}>
            {recipientLines.map((line, i) => (
              <Text key={i} style={i === 0 ? styles.recipientStrong : styles.recipientLine}>
                {line}
              </Text>
            ))}
          </View>
        ) : null}

        {subject ? <Text style={styles.subject}>{subject}</Text> : null}

        <Text style={styles.greeting}>{letter.greeting}</Text>

        {letter.paragraphs.map((p) => (
          <Text key={p.id} style={styles.paragraph}>
            {p.text.trim()}
          </Text>
        ))}

        <View wrap={false}>
          <Text style={styles.closing}>{letter.closing}</Text>
          <Text style={styles.signature}>{sender.fullName}</Text>
        </View>
      </ResumePage>
    </Document>
  );
}
