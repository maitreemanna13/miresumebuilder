"use client";

import "@/lib/browserPolyfills";
import { getTemplate } from "@/templates/registry";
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
      template={getTemplate(templateId)}
      resume={SAMPLE_RESUME}
      accentColor={accentColor}
      heightClass={heightClass}
      scale={scale}
    />
  );
}
