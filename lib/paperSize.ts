// Kept free of react-pdf so the editor store can import it cheaply.

export type PaperSize = "A4" | "LETTER";
export const PAPER_SIZES: { id: PaperSize; label: string }[] = [
  { id: "A4", label: "A4 (India, Europe)" },
  { id: "LETTER", label: "US Letter" },
];

// Templates were designed on US Letter, which stays the default so
// existing resumes look exactly as before.
export const DEFAULT_PAPER_SIZE: PaperSize = "LETTER";

export function isPaperSize(value: unknown): value is PaperSize {
  return value === "A4" || value === "LETTER";
}
