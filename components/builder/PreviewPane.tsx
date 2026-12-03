"use client";

import "@/lib/browserPolyfills";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp, Maximize2, Minimize2, Minus, Plus } from "lucide-react";
import { useResumeStore } from "@/store/resumeStore";
import { getTemplate } from "@/templates/registry";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { renderPdfToCanvases } from "@/lib/pdf/renderPdfPreview";
import { resumeForOutput } from "@/lib/schema/resume";

// Width of an A4 page at 100% zoom, in CSS pixels (210mm at 96dpi).
const A4_WIDTH_PX = 794;
const ZOOM_STEPS = [0.5, 0.75, 1, 1.25, 1.5, 2];
type Zoom = number | "fit";

function PreviewLoading({ label }: { label: string }) {
  return <div className="flex h-full w-full items-center justify-center text-sm text-zinc-400">{label}</div>;
}

function PreviewEmptyState() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-8 text-center">
      <p className="font-display text-sm font-medium text-zinc-600">Your resume preview will appear here</p>
      <p className="max-w-xs text-xs text-zinc-400">
        Add your name in Contact to begin — the page updates as you type.
      </p>
    </div>
  );
}

const BAR_BTN =
  "inline-flex h-8 w-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-hover hover:text-ink disabled:pointer-events-none disabled:opacity-40";

export function PreviewPane() {
  const resume = useResumeStore((s) => s.resume);
  const templateId = useResumeStore((s) => s.selectedTemplateId);
  const accentColor = useResumeStore((s) => s.selectedAccentColor);
  const hasHydrated = useResumeStore((s) => s.hasHydrated);
  const paperSize = useResumeStore((s) => s.paperSize);

  // Regenerating the PDF on every keystroke is wasteful; wait until the
  // user pauses briefly before re-rendering the live preview.
  const debouncedResume = useDebouncedValue(resume, 400);
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [pageCount, setPageCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState<Zoom>("fit");
  const [fullscreen, setFullscreen] = useState(false);

  const isEmpty = !debouncedResume.contact.fullName.trim();

  useEffect(() => {
    if (!hasHydrated || isEmpty) return;
    let cancelled = false;

    async function renderPreview() {
      setStatus("loading");
      try {
        const { Document } = getTemplate(templateId);
        const container = containerRef.current;
        if (!container) return;
        // 2x the PDF's native scale keeps text crisp on high-DPI screens
        // and up to 200% zoom; CSS scales the canvas to the chosen width.
        await renderPdfToCanvases(
          <Document resume={resumeForOutput(debouncedResume)} accentColor={accentColor ?? undefined} />,
          container,
          { scale: 2, canvasClassName: "mb-6 block bg-white shadow-md last:mb-0", paperSize }
        );
        if (cancelled) return;
        setPageCount(container.children.length);
        setStatus("ready");
      } catch (err) {
        if (!cancelled) {
          setStatus("error");
          setErrorMessage(err instanceof Error ? err.message : "Couldn't render preview.");
        }
      }
    }

    renderPreview();
    return () => {
      cancelled = true;
    };
  }, [hasHydrated, isEmpty, debouncedResume, templateId, accentColor, paperSize]);

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === rootRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const pages = useCallback(() => Array.from(containerRef.current?.children ?? []) as HTMLElement[], []);

  function onScroll() {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const middle = scroller.getBoundingClientRect().top + scroller.clientHeight / 3;
    const index = pages().findIndex((p) => p.getBoundingClientRect().bottom > middle);
    setCurrentPage(index === -1 ? pages().length : index + 1);
  }

  function goToPage(n: number) {
    pages()[n - 1]?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function stepZoom(direction: 1 | -1) {
    const scroller = scrollerRef.current;
    const current = zoom === "fit" ? Math.min(1, ((scroller?.clientWidth ?? A4_WIDTH_PX) - 48) / A4_WIDTH_PX) : zoom;
    const next =
      direction === 1 ? ZOOM_STEPS.find((z) => z > current + 0.01) : [...ZOOM_STEPS].reverse().find((z) => z < current - 0.01);
    if (next) setZoom(next);
  }

  function toggleFullscreen() {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void rootRef.current?.requestFullscreen?.();
  }

  if (!hasHydrated) return <PreviewLoading label="Loading…" />;
  if (isEmpty) return <PreviewEmptyState />;

  const pagesWidth = zoom === "fit" ? "100%" : `${Math.round(A4_WIDTH_PX * zoom)}px`;

  return (
    <div ref={rootRef} className="flex h-full w-full flex-col bg-zinc-100">
      <div className="flex h-11 shrink-0 items-center justify-between gap-2 border-b border-line bg-surface px-3">
        <div className="flex items-center gap-1">
          <button type="button" className={BAR_BTN} onClick={() => goToPage(currentPage - 1)} disabled={currentPage <= 1} aria-label="Previous page">
            <ChevronUp aria-hidden className="h-4 w-4" />
          </button>
          <span className="min-w-[5.5rem] text-center text-xs tabular-nums text-muted" aria-live="polite">
            {pageCount ? `Page ${Math.min(currentPage, pageCount)} of ${pageCount}` : "—"}
          </span>
          <button type="button" className={BAR_BTN} onClick={() => goToPage(currentPage + 1)} disabled={currentPage >= pageCount} aria-label="Next page">
            <ChevronDown aria-hidden className="h-4 w-4" />
          </button>
          {pageCount > 2 ? (
            <span className="ml-1 rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700" title="Most recruiters prefer one or two pages">
              Over 2 pages
            </span>
          ) : null}
        </div>
        <div className="flex items-center gap-1">
          <button type="button" className={BAR_BTN} onClick={() => stepZoom(-1)} aria-label="Zoom out" disabled={zoom !== "fit" && zoom <= ZOOM_STEPS[0]}>
            <Minus aria-hidden className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoom("fit")}
            className="min-w-[3.25rem] rounded-md px-1.5 py-1 text-xs tabular-nums text-muted hover:bg-hover hover:text-ink"
            title="Fit to width"
          >
            {zoom === "fit" ? "Fit" : `${Math.round(zoom * 100)}%`}
          </button>
          <button type="button" className={BAR_BTN} onClick={() => stepZoom(1)} aria-label="Zoom in" disabled={zoom !== "fit" && zoom >= ZOOM_STEPS.at(-1)!}>
            <Plus aria-hidden className="h-4 w-4" />
          </button>
          <span aria-hidden className="mx-1 h-5 w-px bg-line" />
          <button type="button" className={BAR_BTN} onClick={toggleFullscreen} aria-label={fullscreen ? "Exit full screen" : "Full screen"}>
            {fullscreen ? <Minimize2 aria-hidden className="h-4 w-4" /> : <Maximize2 aria-hidden className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div ref={scrollerRef} onScroll={onScroll} className="relative min-h-0 flex-1 overflow-auto p-4 sm:p-6">
        {status === "loading" ? (
          <div className="pointer-events-none absolute right-4 top-4 z-10 rounded-md bg-surface px-2.5 py-1 text-xs text-muted shadow-sm">
            Updating…
          </div>
        ) : null}
        {status === "error" ? (
          <div className="p-6 text-center text-sm text-red-600">{errorMessage}</div>
        ) : null}
        <div
          ref={containerRef}
          className="mx-auto"
          style={{ width: pagesWidth, maxWidth: zoom === "fit" ? `${A4_WIDTH_PX}px` : undefined }}
        />
      </div>
    </div>
  );
}
