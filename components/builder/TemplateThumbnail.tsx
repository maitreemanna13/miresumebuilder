"use client";

import { useEffect, useRef, useState } from "react";
import type { Resume } from "@/lib/schema/resume";
import { getTemplate } from "@/templates/registry";
import { renderPdfToCanvases } from "@/lib/pdf/renderPdfPreview";
import { resumeForOutput } from "@/lib/schema/resume";

// Rendering all 42 templates' PDFs to canvas up front (unlike a single
// live-preview pane) would be a real perf hit, especially on mobile — so
// each thumbnail only renders once it's scrolled near the viewport,
// via IntersectionObserver, rather than all at once on page load.
export function TemplateThumbnail({
  templateId,
  resume,
  accentColor,
  heightClass = "h-72",
  scale = 1.5,
}: {
  templateId: string;
  resume: Resume;
  accentColor?: string;
  /** Wrapper height; the page is cropped to it. Use "h-auto" for a full first page. */
  heightClass?: string;
  /** Render resolution relative to the PDF's native size. */
  scale?: number;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isNearViewport) return;
    const container = containerRef.current;
    if (!container) return;
    let cancelled = false;

    async function render() {
      setStatus("loading");
      try {
        const template = getTemplate(templateId);
        await renderPdfToCanvases(
          <template.Document resume={resumeForOutput(resume)} accentColor={accentColor} />,
          container!,
          { maxPages: 1, scale, canvasClassName: "block w-full" }
        );
        if (!cancelled) setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    }

    render();
    return () => {
      cancelled = true;
    };
  }, [isNearViewport, templateId, resume, accentColor, scale]);

  return (
    <div ref={wrapperRef} className={`${heightClass} w-full overflow-hidden bg-zinc-100`}>
      {status !== "ready" ? (
        <div className="flex aspect-[8.5/11] h-full w-full items-center justify-center text-xs text-zinc-400">
          {status === "error" ? "Couldn't render preview" : "Loading…"}
        </div>
      ) : null}
      <div ref={containerRef} className={status === "ready" ? "" : "hidden"} />
    </div>
  );
}
