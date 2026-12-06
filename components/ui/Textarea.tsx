"use client";

import type { TextareaHTMLAttributes } from "react";
import { SAMPLE_FIELD_CLASSES, SAMPLE_HINT, useIsSample } from "./sampleHighlight";

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  // Bullet lists are edited as one line per bullet, so any sample line counts.
  const sample = useIsSample(props.value, true);
  const colorClasses = sample ? SAMPLE_FIELD_CLASSES : "border-zinc-300 focus:border-indigo-500 focus:ring-indigo-500";
  return (
    <textarea
      {...props}
      {...(sample ? { "data-sample": "", title: props.title ?? SAMPLE_HINT, "aria-description": SAMPLE_HINT } : {})}
      className={`w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-1 ${colorClasses} ${className ?? ""}`}
    />
  );
}
