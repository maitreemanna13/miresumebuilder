"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/** Counts a view of a resume example page (its slug only). */
export function ExampleViewTracker({ slug, category, level }: { slug: string; category: string; level: string }) {
  useEffect(() => {
    track("example_view", { example: slug, category, level });
  }, [slug, category, level]);
  return null;
}
