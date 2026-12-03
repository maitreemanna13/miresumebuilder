"use client";

import dynamic from "next/dynamic";

// The template registry pulls in react-pdf and every template; pdf.js also
// touches browser-only globals at import time. Loading it as a separate
// client-only chunk keeps it off the server and out of the page's initial
// JavaScript, so marketing pages stay fast.
const LivePreviewInner = dynamic(() => import("./LivePreviewInner"), {
  ssr: false,
  loading: () => <div className="aspect-[1/1.414] w-full bg-zinc-100" />,
});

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
  return <LivePreviewInner templateId={templateId} accentColor={accentColor} heightClass={heightClass} scale={scale} />;
}
