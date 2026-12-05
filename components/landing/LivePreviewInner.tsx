"use client";

import "@/lib/browserPolyfills";
import { SAMPLE_RESUME } from "@/lib/sampleResume";
import { TemplateThumbnail } from "@/components/builder/TemplateThumbnail";

export default function LivePreviewInner({
  templateId,
  accentColor,
  heightClass,
  scale,
}: {
  templateId: string;
  accentColor?: string;
  heightClass: string;
  scale: number;
}) {
  return (
    <TemplateThumbnail
      templateId={templateId}
      resume={SAMPLE_RESUME}
      accentColor={accentColor}
      heightClass={heightClass}
      scale={scale}
    />
  );
}
