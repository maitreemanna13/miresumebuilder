"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Eye, X } from "lucide-react";
import { exampleImage, exampleImageSrcSet } from "@/lib/content/exampleImages";
import { track } from "@/lib/analytics";

/**
 * "Preview resume": the example's first page as drawn by its recommended
 * template (the same renderer as a download), in a modal dialog.
 */
export function ExamplePreviewButton({
  slug,
  title,
  templateName,
  variant = "secondary",
  source = "page",
}: {
  slug: string;
  title: string;
  templateName: string;
  variant?: "secondary" | "compact";
  source?: "page" | "library" | "home";
}) {
  const [open, setOpen] = useState(false);
  const className =
    variant === "secondary"
      ? "inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-surface px-6 py-3.5 font-display text-sm font-semibold text-ink transition-colors hover:bg-hover"
      : "inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-line bg-surface px-3 py-2 font-display text-sm font-medium text-ink transition-colors hover:bg-hover";
  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          track("example_preview", { example: slug, source });
        }}
        className={className}
        aria-label={variant === "compact" ? `Preview the ${title}` : undefined}
      >
        <Eye aria-hidden className="h-4 w-4" /> Preview{variant === "secondary" ? " resume" : ""}
      </button>
      {open ? <PreviewDialog slug={slug} title={title} templateName={templateName} onClose={() => setOpen(false)} /> : null}
    </>
  );
}

function PreviewDialog({ slug, title, templateName, onClose }: { slug: string; title: string; templateName: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => dialog?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[min(44rem,calc(100vw-1.5rem))] overflow-hidden rounded-xl border border-line bg-surface p-0 text-ink shadow-xl backdrop:bg-black/50"
    >
      <div className="flex max-h-[calc(100dvh-2rem)] flex-col">
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
          <h2 id={titleId} className="min-w-0 truncate font-display text-sm font-semibold">
            {title} <span className="font-normal text-muted">· {templateName} template · page 1</span>
          </h2>
          <button type="button" onClick={onClose} aria-label="Close preview" className="rounded-md p-1 text-muted hover:bg-hover hover:text-ink">
            <X aria-hidden className="h-5 w-5" />
          </button>
        </div>
        <div className="overflow-y-auto bg-page p-3 sm:p-5">
          {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized static WebP with its own srcset */}
          <img
            src={exampleImage(slug, 800)}
            srcSet={exampleImageSrcSet(slug)}
            sizes="(min-width: 48rem) 42rem, 95vw"
            width={800}
            height={1035}
            alt={`First page of the sample ${title.replace(/ Example$/i, "")}, with fictional details`}
            className="mx-auto h-auto w-full max-w-2xl rounded border border-line bg-[#fff] shadow-sm"
          />
        </div>
      </div>
    </dialog>
  );
}
