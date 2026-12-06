"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AlertTriangle } from "lucide-react";
import type { SampleField, SampleSection } from "@/lib/exampleDraft";

/**
 * Before the first download of a resume started from a resume example: lists
 * any fields still holding the example's fictional content and asks the user
 * to confirm the resume is accurate. A native modal dialog, so focus, Escape
 * and the backdrop behave as screen-reader users expect.
 */
export function ExampleExportCheck({
  exampleTitle,
  unchanged,
  formatLabel,
  onConfirm,
  onClose,
}: {
  exampleTitle: string;
  unchanged: SampleField[];
  formatLabel: string;
  onConfirm: () => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [checked, setChecked] = useState(false);
  const titleId = useId();
  const hard = unchanged.filter((f) => !f.soft);
  const shown = hard.slice(0, 8);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => dialog?.close();
  }, []);

  function edit(section: SampleSection) {
    onClose();
    window.dispatchEvent(new CustomEvent("builder:open-section", { detail: section }));
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      // Escape only. Not onClose: the effect's cleanup closes the dialog,
      // and a queued close event would dismiss it again after a remount.
      onCancel={onClose}
      className="m-auto w-[min(32rem,calc(100vw-2rem))] rounded-xl border border-line bg-surface p-0 text-ink shadow-xl backdrop:bg-black/40"
    >
      <div className="p-6">
        <h2 id={titleId} className="flex items-center gap-2 font-display text-lg font-semibold">
          {hard.length ? <AlertTriangle aria-hidden className="h-5 w-5 text-amber-700" /> : null}
          Check your resume before downloading
        </h2>
        {hard.length ? (
          <>
            <p className="mt-2 text-sm leading-6 text-muted">
              This resume started from the {exampleTitle.replace(/ Resume Example$/i, "")} example, and{" "}
              {hard.length === 1 ? "this field still holds" : `these ${hard.length} fields still hold`} its fictional sample
              content:
            </p>
            <ul className="mt-3 max-h-56 space-y-1 overflow-y-auto">
              {shown.map((f) => (
                <li key={f.key}>
                  <button
                    type="button"
                    onClick={() => edit(f.section)}
                    className="w-full truncate rounded-md bg-amber-50 px-3 py-1.5 text-left text-sm text-ink hover:underline"
                  >
                    {f.label}
                  </button>
                </li>
              ))}
            </ul>
            {hard.length > shown.length ? (
              <p className="mt-1 text-xs text-muted">and {hard.length - shown.length} more</p>
            ) : null}
          </>
        ) : (
          <p className="mt-2 text-sm leading-6 text-muted">
            This resume started from a resume example. You&apos;ve replaced its sample content. Read it through once more:
            every detail on your resume must be true.
          </p>
        )}

        <label className="mt-5 flex items-start gap-2.5 text-sm leading-6">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-[#702d55]"
          />
          <span>I&apos;ve checked my resume. The name, contact details, employers, dates and achievements on it are mine and accurate.</span>
        </label>

        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => (hard[0] ? edit(hard[0].section) : onClose())}
            className="rounded-md border border-line px-4 py-2 font-display text-sm font-medium transition-colors hover:bg-hover"
          >
            Keep editing
          </button>
          <button
            type="button"
            disabled={!checked}
            onClick={onConfirm}
            className="rounded-md bg-plum px-4 py-2 font-display text-sm font-semibold text-on-plum transition-colors hover:bg-plum-hover disabled:opacity-50"
          >
            Download {formatLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}
