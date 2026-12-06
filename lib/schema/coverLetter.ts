import { z } from "zod";
import { ContactSchema, type Contact } from "@/lib/schema/resume";

/**
 * A cover letter. The sender (name and contact details) isn't stored here:
 * it comes from the resume's contact section, so the two documents always
 * agree. Empty optional fields fall back to sensible defaults when the
 * letter is drawn (see coverLetterForOutput).
 */
export const CoverLetterParagraphSchema = z.object({
  id: z.string().max(40),
  text: z.string().max(1500),
});

export const CoverLetterSchema = z.object({
  /** Who the letter is addressed to; "" means "Hiring Manager". */
  recipientName: z.string().max(120),
  recipientTitle: z.string().max(120),
  company: z.string().max(160),
  /** Free-form, one line per address line. */
  companyAddress: z.string().max(300),
  /** The role applied for; shown as the letter's subject line. */
  jobTitle: z.string().max(160),
  /** Free text, so any format works; "" means today's date. */
  date: z.string().max(60),
  /** "" means "Dear <recipient>,". */
  greeting: z.string().max(160),
  paragraphs: z.array(CoverLetterParagraphSchema).max(8),
  closing: z.string().max(60),
  /** Used only by the AI assistant; never printed. */
  jobDescription: z.string().max(8000),
});

export type CoverLetter = z.infer<typeof CoverLetterSchema>;
export type CoverLetterParagraph = z.infer<typeof CoverLetterParagraphSchema>;

export const MAX_PARAGRAPHS = 8;

export function newParagraphId(): string {
  return `p-${Math.random().toString(36).slice(2, 10)}`;
}

export const EMPTY_COVER_LETTER: CoverLetter = {
  recipientName: "",
  recipientTitle: "",
  company: "",
  companyAddress: "",
  jobTitle: "",
  date: "",
  greeting: "",
  paragraphs: [{ id: "p-first", text: "" }],
  closing: "Sincerely,",
  jobDescription: "",
};

/** Today's date as it reads in a letter, e.g. "6 December 2026". */
export function letterDate(now = new Date()): string {
  return now.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export function defaultGreeting(letter: Pick<CoverLetter, "recipientName">): string {
  return `Dear ${letter.recipientName.trim() || "Hiring Manager"},`;
}

/** The letter with defaults filled in and blank paragraphs dropped, ready to draw or export. */
export function coverLetterForOutput(letter: CoverLetter, now = new Date()): CoverLetter {
  return {
    ...letter,
    date: letter.date.trim() || letterDate(now),
    greeting: letter.greeting.trim() || defaultGreeting(letter),
    closing: letter.closing.trim() || "Sincerely,",
    paragraphs: letter.paragraphs.filter((p) => p.text.trim()),
  };
}

/** Fill in anything missing from an older or partial saved letter. */
export function normalizeCoverLetter(input: Partial<CoverLetter> | undefined): CoverLetter {
  const merged = { ...EMPTY_COVER_LETTER, ...(input ?? {}) };
  const paragraphs = Array.isArray(merged.paragraphs) && merged.paragraphs.length ? merged.paragraphs : EMPTY_COVER_LETTER.paragraphs;
  return { ...merged, paragraphs: paragraphs.slice(0, MAX_PARAGRAPHS) };
}

/** Contact details as shown in a letterhead: links without "https://www.". */
export function letterheadContacts(contact: Contact): string[] {
  const tidy = (url?: string) => url?.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");
  return [contact.email, contact.phone, contact.location, tidy(contact.linkedin), tidy(contact.website)]
    .map((v) => v?.trim())
    .filter((v): v is string => Boolean(v));
}

/**
 * The resume's contact details as the letter's sender: no photo, and any
 * email or link that isn't valid yet left out, so a typo in the resume
 * never blocks downloading the letter (the resume editor flags it).
 */
export function senderFromContact(contact: Contact): Contact {
  const keep = (key: "email" | "website" | "linkedin" | "github") => {
    const value = contact[key];
    return value && ContactSchema.shape[key].safeParse(value).success ? value : "";
  };
  return {
    ...contact,
    photoDataUrl: undefined,
    email: keep("email"),
    website: keep("website"),
    linkedin: keep("linkedin"),
    github: keep("github"),
  };
}

/** File name for a downloaded letter, e.g. "priya-sharma-cover-letter.pdf". */
export function coverLetterFileName(fullName: string, extension: string): string {
  const slug = fullName.trim() ? fullName.trim().replace(/[^a-z0-9]+/gi, "-").toLowerCase() : "my";
  return `${slug}-cover-letter.${extension}`;
}

/* ── Designs ─────────────────────────────────────────────────────────── */

export type CoverLetterDesignId = "classic" | "modern" | "elegant" | "minimal";

export const COVER_LETTER_DESIGNS: { id: CoverLetterDesignId; name: string; description: string }[] = [
  { id: "classic", name: "Classic", description: "Serif type with a ruled letterhead" },
  { id: "modern", name: "Modern", description: "A colour band across the top" },
  { id: "elegant", name: "Elegant", description: "Centred serif name with a fine accent rule" },
  { id: "minimal", name: "Minimal", description: "Clean sans-serif, accent on the name only" },
];

export function isCoverLetterDesign(value: unknown): value is CoverLetterDesignId {
  return COVER_LETTER_DESIGNS.some((d) => d.id === value);
}

/** Accent used when neither the letter nor the resume has chosen a colour. */
export const DEFAULT_LETTER_ACCENT = "#702d55";

/** The letter design closest in feel to a resume template's style (templates/catalog). */
export function designForTemplateStyle(style: "traditional" | "modern" | "creative" | undefined): CoverLetterDesignId {
  if (style === "traditional") return "classic";
  if (style === "creative") return "elegant";
  return "modern";
}
