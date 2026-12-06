"use client";

import { useMemo } from "react";
import { Check, ChevronDown, Info } from "lucide-react";
import { useResumeStore } from "@/store/resumeStore";
import { PERSONALISE_STEPS, presentSamples, unchangedSamples, type SampleSection } from "@/lib/exampleDraft";

function openSection(section: SampleSection | "ats") {
  window.dispatchEvent(new CustomEvent("builder:open-section", { detail: section }));
}

/**
 * Shown at the top of the editor while the resume still holds content from a
 * resume example: says the content is fictional, and walks the user through
 * replacing it in six steps. Each step opens its section, where fields still
 * holding sample text are marked in amber.
 */
export function ExampleDraftPanel() {
  const origin = useResumeStore((s) => s.exampleOrigin);
  const resume = useResumeStore((s) => s.resume);

  const state = useMemo(() => {
    if (!origin || presentSamples(origin, resume) === 0) return null;
    const unchanged = unchangedSamples(origin, resume);
    const steps = PERSONALISE_STEPS.map((step) => {
      const left = unchanged.filter((f) => step.sections.includes(f.section));
      const hard = left.filter((f) => !f.soft);
      return { ...step, left, hard, firstSection: (hard[0] ?? left[0])?.section ?? step.sections[0] };
    });
    const hardLeft = unchanged.filter((f) => !f.soft).length;
    const hardTotal = origin.fields.filter((f) => !f.soft).length;
    return { steps, hardLeft, hardTotal };
  }, [origin, resume]);

  if (!origin || !state) return null;
  const { steps, hardLeft, hardTotal } = state;
  const done = hardLeft === 0;

  return (
    <details open className="group shrink-0 border-b border-line bg-blush">
      <summary className="flex cursor-pointer list-none items-start gap-3 px-5 py-3.5 marker:hidden">
        <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink" />
        <span className="min-w-0 flex-1">
          <span className="block font-display text-sm font-semibold text-ink">
            {done ? "Sample content replaced" : `Personalise your ${origin.title.replace(/ Resume Example$/i, "")} resume`}
          </span>
          <span className="mt-0.5 block text-xs text-muted">
            {done
              ? "Read it through once more, then download."
              : `${hardTotal - hardLeft} of ${hardTotal} sample fields replaced`}
          </span>
        </span>
        <ChevronDown aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-muted transition-transform group-open:rotate-180" />
      </summary>

      <div className="px-5 pb-4">
        <p className="text-xs leading-5 text-ink">
          This draft started from a resume example. The name, contact details, employers, dates and figures are{" "}
          <strong>fictional sample content</strong>. Replace them with your own real experience. Fields that still
          hold sample text are marked in amber.
        </p>
        <div
          className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface"
          role="progressbar"
          aria-label="Sample fields replaced"
          aria-valuemin={0}
          aria-valuemax={hardTotal}
          aria-valuenow={hardTotal - hardLeft}
        >
          <div className="h-full rounded-full bg-plum transition-[width]" style={{ width: `${((hardTotal - hardLeft) / Math.max(hardTotal, 1)) * 100}%` }} />
        </div>
        <ol className="mt-3 space-y-1">
          {steps.map((s, i) => {
            const complete = s.hard.length === 0;
            const status = complete
              ? s.left.length
                ? "Check they apply to you"
                : "Done"
              : `${s.hard.length} to replace`;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => openSection(s.firstSection)}
                  className="flex w-full items-center gap-2.5 rounded-md px-2 py-1.5 text-left text-sm transition-colors hover:bg-surface"
                >
                  <span
                    aria-hidden
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                      complete ? "bg-plum text-on-plum" : "border border-line bg-surface text-muted"
                    }`}
                  >
                    {complete ? <Check className="h-3 w-3" /> : i + 1}
                  </span>
                  <span className="flex-1 text-ink">{s.label}</span>
                  <span className={`text-xs ${complete ? "text-muted" : "text-amber-700"}`}>{status}</span>
                </button>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              onClick={() => openSection("ats")}
              className="flex w-full items-center gap-2.5 rounded-md px-2 py-1.5 text-left text-sm transition-colors hover:bg-surface"
            >
              <span aria-hidden className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-[11px] font-semibold text-muted">
                6
              </span>
              <span className="flex-1 text-ink">Review and download</span>
              <span className="text-xs text-muted">{done ? "Ready" : "Run the ATS check"}</span>
            </button>
          </li>
        </ol>
      </div>
    </details>
  );
}
