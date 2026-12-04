"use client";

import "@/lib/browserPolyfills";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, X } from "lucide-react";
import { useResumeStore } from "@/store/resumeStore";
import { TEMPLATE_LIST, TEMPLATE_NAMES } from "@/templates/names";
import { ACCENT_COLORS } from "@/templates/shared/colorPalette";
import {
  LAYOUT_LABELS,
  LEVEL_LABELS,
  PROFESSION_LABELS,
  TEMPLATE_COLLECTIONS,
  getTemplateMeta,
  isCollectionId,
  type CollectionId,
} from "@/templates/catalog";
import {
  AtsBadge,
  DEFAULT_TEMPLATE_FILTERS,
  TemplateFilters,
  filterTemplates,
} from "@/components/templates/TemplateFilters";
import { track } from "@/lib/analytics";
import type { Resume } from "@/lib/schema/resume";
import { SAMPLE_RESUME } from "@/lib/sampleResume";

// pdf.js (used inside TemplateThumbnail) touches browser-only globals at
// module-evaluation time, so it must never be evaluated during SSR — same
// reason the builder's live preview is dynamically imported this way.
function ThumbnailPlaceholder() {
  return (
    <div className="flex h-72 w-full items-center justify-center bg-zinc-100 text-xs text-zinc-400">
      Loading…
    </div>
  );
}

const TemplateThumbnail = dynamic(
  () => import("@/components/builder/TemplateThumbnail").then((mod) => mod.TemplateThumbnail),
  { ssr: false, loading: ThumbnailPlaceholder }
);

function PreviewDialog({
  templateId,
  resume,
  accentColor,
  onClose,
  onUse,
}: {
  templateId: string;
  resume: Resume;
  accentColor?: string;
  onClose: () => void;
  onUse: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const meta = getTemplateMeta(templateId);

  // Native modal dialog: focus trap, Escape to close and inert background
  // come from the browser.
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="preview-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      className="m-auto max-h-[92vh] w-[min(960px,94vw)] overflow-hidden rounded-2xl border border-line bg-surface p-0 text-ink shadow-lg backdrop:bg-black/50"
    >
      <div className="grid max-h-[92vh] md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="overflow-y-auto bg-zinc-100 p-4 sm:p-6">
          <div className="mx-auto max-w-[520px] overflow-hidden rounded-sm shadow-md">
            <TemplateThumbnail templateId={templateId} resume={resume} accentColor={accentColor} heightClass="h-auto" scale={2} />
          </div>
        </div>
        <div className="flex flex-col gap-5 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="preview-title" className="text-2xl font-semibold text-ink">{TEMPLATE_NAMES[templateId]}</h2>
              <div className="mt-2"><AtsBadge templateId={templateId} /></div>
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close preview"
              className="rounded-md p-1.5 text-muted hover:bg-hover hover:text-ink"
            >
              <X aria-hidden className="h-5 w-5" />
            </button>
          </div>
          <dl className="grid gap-3 text-sm">
            <div>
              <dt className="font-display text-xs font-semibold uppercase tracking-wider text-muted">Layout</dt>
              <dd className="mt-1 text-ink">{LAYOUT_LABELS[meta.layout]}{meta.photo ? ", with photo" : ""}</dd>
            </div>
            <div>
              <dt className="font-display text-xs font-semibold uppercase tracking-wider text-muted">Good for</dt>
              <dd className="mt-1 text-ink">{meta.professions.map((p) => PROFESSION_LABELS[p]).join(" · ")}</dd>
            </div>
            <div>
              <dt className="font-display text-xs font-semibold uppercase tracking-wider text-muted">Experience level</dt>
              <dd className="mt-1 text-ink">{meta.levels.map((l) => LEVEL_LABELS[l]).join(" · ")}</dd>
            </div>
          </dl>
          <p className="text-sm text-muted">
            The preview uses your own details when you have a resume in progress. You can switch
            templates any time without losing anything.
          </p>
          <div className="mt-auto flex flex-col gap-2 sm:flex-row md:flex-col">
            <button
              type="button"
              onClick={onUse}
              className="rounded-lg bg-plum px-5 py-3 font-display text-sm font-semibold text-on-plum transition-colors hover:bg-plum-hover"
            >
              Use this template
            </button>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="rounded-lg border border-line px-5 py-3 font-display text-sm font-medium text-ink hover:bg-hover"
            >
              Keep browsing
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

/**
 * The interactive gallery; the heading and copy are server-rendered in
 * page.tsx. ?collection= and ?preview= set its starting state, and a new
 * query string (e.g. a collection link on the same page) starts it afresh.
 */
/**
 * Server-rendered stand-in while the query string is read on the client: the
 * same gallery with no collection or preview, so the page has its full content
 * in the HTML and nothing moves when the real one mounts.
 */
export function TemplateGalleryFallback() {
  return <GalleryInner initialCollection={null} initialPreview={null} />;
}

export function TemplateGallery() {
  const params = useSearchParams();
  return (
    <GalleryInner
      key={params.toString()}
      initialCollection={params.get("collection")}
      initialPreview={params.get("preview")}
    />
  );
}

function GalleryInner({ initialCollection, initialPreview }: { initialCollection: string | null; initialPreview: string | null }) {
  const router = useRouter();
  const ownResume = useResumeStore((s) => s.resume);
  // Show the user's own details when they have some; otherwise a sample,
  // so a first-time visitor isn't looking at empty pages.
  const resume = ownResume.contact.fullName.trim() ? ownResume : SAMPLE_RESUME;
  const hasHydrated = useResumeStore((s) => s.hasHydrated);
  const selectedTemplateId = useResumeStore((s) => s.selectedTemplateId);
  const setSelectedTemplateId = useResumeStore((s) => s.setSelectedTemplateId);
  const selectedAccentColor = useResumeStore((s) => s.selectedAccentColor);
  const setSelectedAccentColor = useResumeStore((s) => s.setSelectedAccentColor);
  const [filters, setFilters] = useState(DEFAULT_TEMPLATE_FILTERS);
  const [collection, setCollection] = useState<CollectionId | null>(isCollectionId(initialCollection) ? initialCollection : null);
  const [previewId, setPreviewId] = useState<string | null>(
    initialPreview && initialPreview in TEMPLATE_NAMES ? initialPreview : null
  );

  const activeCollection = TEMPLATE_COLLECTIONS.find((c) => c.id === collection);
  const visibleTemplates = filterTemplates(TEMPLATE_LIST, filters).filter(
    (t) => !activeCollection || activeCollection.includes(t.id)
  );

  function chooseTemplate(id: string, from: string) {
    setSelectedTemplateId(id);
    track("template_selected", { template: id, from });
    router.push("/build");
  }

  return (
    <>

        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Collections">
          {[{ id: null, label: "All", description: "Every template" }, ...TEMPLATE_COLLECTIONS].map((c) => {
            const active = collection === c.id;
            return (
              <li key={c.id ?? "all"}>
                <button
                  type="button"
                  aria-pressed={active}
                  title={c.description}
                  onClick={() => setCollection(c.id as CollectionId | null)}
                  className={`rounded-md border px-3.5 py-2 font-display text-sm font-medium transition-colors ${
                    active ? "border-plum bg-plum text-on-plum" : "border-line bg-surface text-ink hover:bg-hover"
                  }`}
                >
                  {c.label}
                </button>
              </li>
            );
          })}
        </ul>
        {activeCollection ? <p className="mt-3 text-sm text-muted">{activeCollection.description}</p> : null}

        <div className="mt-8 grid gap-6 rounded-xl border border-line bg-surface p-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <TemplateFilters value={filters} onChange={setFilters} resultCount={visibleTemplates.length} />
          <div>
            <p className="text-xs font-medium text-zinc-600">Colour</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedAccentColor(null)}
                aria-label="Template's own colour"
                aria-pressed={selectedAccentColor === null}
                title="Template's own colour"
                className={`h-6 w-6 rounded-full border-2 bg-[#fff] bg-[linear-gradient(135deg,transparent_47%,#d4d4d8_47%,#d4d4d8_53%,transparent_53%)] ${
                  selectedAccentColor === null ? "border-ink" : "border-line"
                }`}
              />
              {ACCENT_COLORS.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  onClick={() => setSelectedAccentColor(color.value)}
                  aria-label={color.name}
                  aria-pressed={selectedAccentColor === color.value}
                  title={color.name}
                  style={{ backgroundColor: color.value }}
                  className={`h-6 w-6 rounded-full border-2 ${
                    selectedAccentColor === color.value ? "border-ink" : "border-transparent"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {visibleTemplates.length === 0 ? (
          <div className="mt-12 rounded-xl border border-dashed border-line p-10 text-center">
            <p className="font-display font-semibold text-ink">No templates match these filters.</p>
            <button
              type="button"
              onClick={() => {
                setFilters(DEFAULT_TEMPLATE_FILTERS);
                setCollection(null);
              }}
              className="mt-3 font-display text-sm font-semibold text-accent-ink hover:underline"
            >
              Show all templates
            </button>
          </div>
        ) : (
          <div className="mt-10 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleTemplates.map((template) => {
              const isSelected = hasHydrated && template.id === selectedTemplateId;
              return (
                <div
                  key={template.id}
                  className={`flex flex-col overflow-hidden rounded-xl border bg-surface transition-shadow hover:shadow-md ${
                    isSelected ? "border-plum ring-2 ring-plum" : "border-line"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setPreviewId(template.id)}
                    aria-label={`Preview ${template.name}`}
                    className="group relative block"
                  >
                    {/* Thumbnails wait for the saved resume and colour, so each renders once. */}
                    {hasHydrated ? (
                      <TemplateThumbnail
                        templateId={template.id}
                        resume={resume}
                        accentColor={selectedAccentColor ?? undefined}
                      />
                    ) : (
                      <ThumbnailPlaceholder />
                    )}
                    <span className="absolute inset-x-0 bottom-3 mx-auto flex w-fit items-center gap-1.5 rounded-md bg-surface px-3 py-1.5 font-display text-xs font-semibold text-ink opacity-0 shadow-md transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Eye aria-hidden className="h-3.5 w-3.5" /> Preview
                    </span>
                  </button>
                  <div className="flex items-center justify-between gap-2 border-t border-line px-4 py-3">
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="truncate font-display text-sm font-semibold text-ink">{template.name}</span>
                      <AtsBadge templateId={template.id} />
                    </span>
                    <button
                      type="button"
                      onClick={() => chooseTemplate(template.id, "gallery")}
                      aria-label={`Use ${template.name}`}
                      className={`shrink-0 rounded-md px-3 py-1.5 font-display text-xs font-semibold transition-colors ${
                        isSelected ? "bg-plum text-on-plum hover:bg-plum-hover" : "border border-line text-ink hover:bg-hover"
                      }`}
                    >
                      {isSelected ? "Selected — continue" : "Use"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      {hasHydrated && previewId ? (
        <PreviewDialog
          templateId={previewId}
          resume={resume}
          accentColor={selectedAccentColor ?? undefined}
          onClose={() => setPreviewId(null)}
          onUse={() => chooseTemplate(previewId, "preview_dialog")}
        />
      ) : null}
    </>
  );
}
