"use client";

import { createContext, useContext } from "react";

/**
 * The example draft's sample strings that are still on the resume. The editor
 * provides it; Input and Textarea use it to mark fields still holding sample
 * text. Outside the editor there's no provider, so nothing is marked.
 */
export const SampleValuesContext = createContext<Set<string> | null>(null);

export const SAMPLE_HINT = "Sample text from the resume example. Replace it with your own.";

/** Classes for a field still holding sample text (amber; globals.css tones bg-amber-50 down in dark mode). */
export const SAMPLE_FIELD_CLASSES = "border-amber-400 bg-amber-50 focus:border-amber-500 focus:ring-amber-500";

export function useIsSample(value: unknown, multiline = false): boolean {
  const samples = useContext(SampleValuesContext);
  if (!samples || samples.size === 0 || typeof value !== "string") return false;
  const v = value.trim();
  if (!v) return false;
  if (samples.has(v)) return true;
  return multiline && v.split("\n").some((line) => samples.has(line.trim()));
}
