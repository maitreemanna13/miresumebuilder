"use client";

import "@/lib/browserPolyfills";
import { useEffect, useMemo, useRef, useState } from "react";
import { useResumeStore } from "@/store/resumeStore";
import { useCoverLetterStore } from "@/store/coverLetterStore";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { renderPdfToCanvases } from "@/lib/pdf/renderPdfPreview";
import { coverLetterForOutput, senderFromContact } from "@/lib/schema/coverLetter";
import { CoverLetterDocument } from "@/templates/coverLetter/CoverLetterDocument";
import { useLetterLook } from "./useLetterLook";

// Width of an A4 page at 100% zoom, in CSS pixels.
const PAGE_WIDTH_PX = 794;

/** Live preview: the same react-pdf document the PDF download uses, drawn to canvas. */
export function CoverLetterPreview() {
  const letter = useCoverLetterStore((s) => s.letter);
  const contact = useResumeStore((s) => s.resume.contact);
  const paperSize = useResumeStore((s) => s.paperSize);
  const { design, accent } = useLetterLook();

  // Redraw once typing pauses, not on every keystroke.
  // Memoised so the debounce only restarts when the letter or contact changes.
  const content = useMemo(() => ({ letter, contact }), [letter, contact]);
  const debounced = useDebouncedValue(content, 400);
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [pageCount, setPageCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const container = containerRef.current;
      if (!container) return;
      setStatus("loading");
      try {
        await renderPdfToCanvases(
          <CoverLetterDocument
            letter={coverLetterForOutput(debounced.letter)}
            sender={senderFromContact(debounced.contact)}
            design={design}
            accentColor={accent}
          />,
          container,
          { scale: 2, canvasClassName: "mb-6 block bg-white shadow-md last:mb-0", paperSize }
        );
        if (cancelled) return;
        setPageCount(container.children.length);
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [debounced, design, accent, paperSize]);

  return (
    <div className="flex h-full w-full flex-col bg-zinc-100 dark:bg-zinc-900">
      <div className="flex h-11 shrink-0 items-center justify-between gap-2 border-b border-line bg-surface px-4">
        <span className="text-xs text-muted" aria-live="polite">
          {pageCount ? `${pageCount} ${pageCount === 1 ? "page" : "pages"}` : "—"}
        </span>
        {pageCount > 1 ? (
          <span className="rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700">
            Cover letters usually fit on one page
          </span>
        ) : null}
      </div>
      <div className="relative min-h-0 flex-1 overflow-auto p-4 sm:p-6">
        {status === "loading" ? (
          <div className="pointer-events-none absolute right-4 top-4 z-10 rounded-md bg-surface px-2.5 py-1 text-xs text-muted shadow-sm">
            Updating…
          </div>
        ) : null}
        {status === "error" ? (
          <p className="p-6 text-center text-sm text-red-600">Couldn&apos;t draw the preview. Your letter is still saved.</p>
        ) : null}
        <div ref={containerRef} className="mx-auto w-full" style={{ maxWidth: `${PAGE_WIDTH_PX}px` }} />
      </div>
    </div>
  );
}
