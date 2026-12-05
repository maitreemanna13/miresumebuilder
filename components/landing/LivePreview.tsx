"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

function Placeholder() {
  return <div className="aspect-[8.5/11] w-full bg-zinc-100" />;
}

// The template registry pulls in react-pdf and every template (about 1.4 MB
// of JavaScript), and pdf.js touches browser-only globals at import time. It
// lives in a client-only chunk that's fetched only when a preview is about to
// be seen, so it never competes with the page's first paint and hydration.
const LivePreviewInner = dynamic(() => import("./LivePreviewInner"), {
  ssr: false,
  loading: Placeholder,
});

/** Resolves when the browser is idle (or after a short delay where idle callbacks aren't supported). */
function whenIdle(cb: () => void): () => void {
  if ("requestIdleCallback" in window) {
    const id = window.requestIdleCallback(cb, { timeout: 2000 });
    return () => window.cancelIdleCallback(id);
  }
  const id = setTimeout(cb, 200);
  return () => clearTimeout(id);
}

/**
 * A real template rendered from the sample resume, exactly as the editor
 * preview draws it (PDF onto canvas). Document colours are the template's
 * own and don't follow the site theme.
 */
export function LivePreview({
  templateId,
  accentColor,
  heightClass = "h-auto",
  scale = 1.5,
}: {
  templateId: string;
  accentColor?: string;
  heightClass?: string;
  scale?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelIdle: (() => void) | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        cancelIdle = whenIdle(() => setShow(true));
      },
      { rootMargin: "100% 0px" }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelIdle?.();
    };
  }, []);

  return (
    <div ref={ref}>
      {show ? (
        <LivePreviewInner templateId={templateId} accentColor={accentColor} heightClass={heightClass} scale={scale} />
      ) : (
        <Placeholder />
      )}
    </div>
  );
}
