"use client";

import "@/lib/browserPolyfills";
import { useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useResumeStore } from "@/store/resumeStore";
import { TEMPLATES } from "@/templates/registry";
import { ACCENT_COLORS } from "@/templates/shared/colorPalette";
import {
  AtsBadge,
  DEFAULT_TEMPLATE_FILTERS,
  TemplateFilters,
  filterTemplates,
} from "@/components/templates/TemplateFilters";
import { track } from "@/lib/analytics";
import { SiteHeader } from "@/components/site/SiteHeader";

// pdf.js (used inside TemplateThumbnail) touches browser-only globals at
// module-evaluation time, so it must never be evaluated during SSR — same
// reason the builder's live preview is dynamically imported this way.
const TemplateThumbnail = dynamic(
  () => import("@/components/builder/TemplateThumbnail").then((mod) => mod.TemplateThumbnail),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-72 w-full items-center justify-center bg-zinc-100 text-xs text-zinc-400">
        Loading…
      </div>
    ),
  }
);

export default function ChooseTemplatePage() {
  const router = useRouter();
  const resume = useResumeStore((s) => s.resume);
  const hasHydrated = useResumeStore((s) => s.hasHydrated);
  const selectedTemplateId = useResumeStore((s) => s.selectedTemplateId);
  const setSelectedTemplateId = useResumeStore((s) => s.setSelectedTemplateId);
  const selectedAccentColor = useResumeStore((s) => s.selectedAccentColor);
  const setSelectedAccentColor = useResumeStore((s) => s.setSelectedAccentColor);
  const [filters, setFilters] = useState(DEFAULT_TEMPLATE_FILTERS);
  const visibleTemplates = filterTemplates(TEMPLATES, filters);

  if (!hasHydrated) {
    return <div className="p-8 text-sm text-zinc-500">Loading…</div>;
  }

  return (
    <>
    <SiteHeader />
    <main id="main" className="mx-auto flex max-w-5xl flex-col items-center px-6 py-16">
      <h1 className="text-center text-3xl font-bold text-zinc-900">Choose your template</h1>
      <p className="mt-2 text-center text-zinc-500">
        Each preview uses the details we found in your resume. Pick your favorite — you can
        change it anytime.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedAccentColor(null)}
          aria-label="Use default color"
          className={`h-6 w-6 rounded-full border-2 bg-white bg-[linear-gradient(135deg,transparent_47%,#d4d4d8_47%,#d4d4d8_53%,transparent_53%)] ${
            selectedAccentColor === null ? "border-zinc-900" : "border-zinc-300"
          }`}
        />
        {ACCENT_COLORS.map((color) => (
          <button
            key={color.value}
            type="button"
            onClick={() => setSelectedAccentColor(color.value)}
            aria-label={color.name}
            title={color.name}
            style={{ backgroundColor: color.value }}
            className={`h-6 w-6 rounded-full border-2 ${
              selectedAccentColor === color.value ? "border-zinc-900" : "border-transparent"
            }`}
          />
        ))}
      </div>

      <div className="mt-6 w-full">
        <TemplateFilters
          value={filters}
          onChange={setFilters}
          resultCount={visibleTemplates.length}
        />
      </div>

      <div className="mt-8 grid w-full grid-cols-1 gap-6 sm:grid-cols-3">
        {visibleTemplates.map((template) => {
          const isSelected = template.id === selectedTemplateId;
          return (
            <button
              key={template.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => {
                setSelectedTemplateId(template.id);
                track("template_selected", { template: template.id, from: "gallery" });
              }}
              className={`flex flex-col overflow-hidden rounded-lg border-2 text-left transition-colors ${
                isSelected ? "border-indigo-600 ring-1 ring-indigo-600" : "border-zinc-200 hover:border-indigo-300"
              }`}
            >
              <TemplateThumbnail
                template={template}
                resume={resume}
                accentColor={selectedAccentColor ?? undefined}
              />
              <div className="flex items-center justify-between px-3 py-2">
                <span className="text-sm font-medium text-zinc-900">{template.name}</span>
                <span className="flex items-center gap-2">
                  <AtsBadge templateId={template.id} />
                  {isSelected ? <span className="text-xs text-indigo-600">Selected</span> : null}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-10 flex w-full max-w-xs items-center justify-between">
        <button
          type="button"
          onClick={() => router.push("/upload")}
          className="rounded-md border border-zinc-300 px-5 py-2 text-sm font-medium text-zinc-700 hover:border-indigo-400"
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => router.push("/build")}
          className="rounded-md bg-indigo-600 px-6 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Choose this template
        </button>
      </div>
    </main>
    </>
  );
}
