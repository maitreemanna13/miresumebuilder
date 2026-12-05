"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";
import {
  SIGNATURE_COLLECTIONS,
  SHOWCASE_IMAGE_WIDTHS,
  showcaseImageName,
  type ShowcaseSlot,
} from "@/lib/content/signatureCollection";
import { TEMPLATE_NAMES, FIXED_COLOUR_TEMPLATES } from "@/templates/names";
import { LAYOUT_LABELS, LEVEL_LABELS, PROFESSION_LABELS, getTemplateMeta, isAtsSafe } from "@/templates/catalog";
import { ACCENT_COLORS } from "@/templates/shared/colorPalette";
import type { Resume } from "@/lib/schema/resume";
import { track } from "@/lib/analytics";

const AUTOPLAY_MS = 8000;
const COUNT = SIGNATURE_COLLECTIONS.length;
const [SMALL, LARGE] = SHOWCASE_IMAGE_WIDTHS;

// Only loaded if a visitor picks a different colour in the preview dialog:
// the PDF engine is large, and the images already show the default colours.
const TemplateThumbnail = dynamic(
  () => import("@/components/builder/TemplateThumbnail").then((m) => m.TemplateThumbnail),
  { ssr: false, loading: () => <div className="aspect-[8.5/11] w-full bg-white" /> }
);

function src(slot: ShowcaseSlot, width: number) {
  return `/showcase/${showcaseImageName(slot)}-${width}.webp`;
}

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false
  );
}

/** Where each of the three papers sits: centre piece, then the two behind it. */
// Stage is 100:80; the centre paper (50% wide, Letter-shaped) sits 7% down,
// the side papers 15% down, all inside the stage edges.
const POSITIONS = [
  "left-1/2 top-[7%] z-20 w-[50%] -translate-x-1/2",
  "left-[5%] top-[15%] z-10 w-[38%] -rotate-[6deg]",
  "right-[5%] top-[15%] z-10 w-[38%] rotate-[6deg]",
];
const RESTING = ["", "-rotate-[2deg]", "rotate-[2deg]"];

function Paper({ slot, position, active, onOpen }: { slot: ShowcaseSlot; position: number; active: boolean; onOpen: () => void }) {
  const name = TEMPLATE_NAMES[slot.templateId] ?? slot.templateId;
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Preview the ${name} template`}
      className={`group absolute block transition-[transform,opacity] duration-700 ease-out motion-reduce:transition-none ${POSITIONS[position]} ${
        active ? "" : RESTING[position]
      } focus-visible:outline-offset-4`}
    >
      <span className="block overflow-hidden rounded-[3px] bg-white shadow-[0_1px_2px_rgba(48,20,40,0.08),0_28px_56px_-18px_rgba(48,20,40,0.42)] ring-1 ring-black/5 transition-transform duration-300 group-hover:-translate-y-1.5 motion-reduce:transition-none dark:shadow-[0_1px_2px_rgba(0,0,0,0.3),0_28px_56px_-16px_rgba(0,0,0,0.7)]">
        {/* Pre-sized WebP from scripts/showcase: no runtime image optimisation needed. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src(slot, SMALL)}
          srcSet={`${src(slot, SMALL)} ${SMALL}w, ${src(slot, LARGE)} ${LARGE}w`}
          sizes={position === 0 ? "(min-width: 1024px) 340px, 50vw" : "(min-width: 1024px) 260px, 38vw"}
          width={SMALL}
          height={Math.round((SMALL * 11) / 8.5)}
          alt=""
          loading="lazy"
          decoding="async"
          className="block aspect-[8.5/11] w-full"
        />
      </span>
    </button>
  );
}

export function SignatureCarousel() {
  const router = useRouter();
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  // Collections are mounted only once shown (or about to be), so their images
  // aren't fetched until needed.
  const [mounted, setMounted] = useState<Set<number>>(() => new Set([0, 1 % COUNT]));
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [open, setOpen] = useState<{ collection: number; slot: number } | null>(null);
  const pointer = useRef<{ x: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  const go = useCallback((next: number) => {
    const i = (next + COUNT) % COUNT;
    setIndex(i);
    setMounted((m) => new Set([...m, i, (i + 1) % COUNT]));
  }, []);

  // A visitor who navigates has taken control: stop rotating for good.
  const userGo = useCallback(
    (next: number) => {
      setPlaying(false);
      go(next);
    },
    [go]
  );

  const autoplay = playing && !reduced && !hovered && !focused && open === null;
  useEffect(() => {
    if (!autoplay) return;
    const t = setTimeout(() => {
      if (!document.hidden) go(index + 1);
    }, AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [autoplay, index, go]);

  const current = SIGNATURE_COLLECTIONS[index];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="The Signature Collection"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
      onKeyDown={(e) => {
        if (open) return;
        if (e.key === "ArrowLeft") userGo(index - 1);
        if (e.key === "ArrowRight") userGo(index + 1);
      }}
    >
      <div
        className="relative touch-pan-y overflow-hidden rounded-3xl bg-blush bg-[radial-gradient(120%_80%_at_50%_0%,rgba(255,255,255,0.7),transparent_60%)] dark:bg-[radial-gradient(120%_80%_at_50%_0%,rgba(164,83,128,0.25),transparent_60%)]"
        onPointerDown={(e) => {
          pointer.current = { x: e.clientX, moved: false };
        }}
        onPointerMove={(e) => {
          if (pointer.current && Math.abs(e.clientX - pointer.current.x) > 10) pointer.current.moved = true;
        }}
        onPointerUp={(e) => {
          const p = pointer.current;
          pointer.current = null;
          if (!p) return;
          const dx = e.clientX - p.x;
          if (Math.abs(dx) > 50) {
            suppressClick.current = true;
            userGo(index + (dx < 0 ? 1 : -1));
          }
        }}
        onClickCapture={(e) => {
          // A swipe that ends on a paper shouldn't also open it.
          if (suppressClick.current) {
            suppressClick.current = false;
            e.stopPropagation();
            e.preventDefault();
          }
        }}
      >
        <div className="relative mx-auto aspect-[100/80] w-full max-w-[680px]">
          {SIGNATURE_COLLECTIONS.map((c, ci) => {
            const active = ci === index;
            return (
              <div
                key={c.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${ci + 1} of ${COUNT}: ${c.name}`}
                aria-hidden={!active || undefined}
                inert={!active || undefined}
                className={`absolute inset-0 transition-opacity duration-700 ease-out motion-reduce:transition-none ${
                  active ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                {mounted.has(ci)
                  ? c.slots.map((slot, si) => (
                      <Paper
                        key={si}
                        slot={slot}
                        position={si}
                        active={active}
                        onOpen={() => {
                          setPlaying(false);
                          setOpen({ collection: ci, slot: si });
                          track("cta_click", { cta: "showcase_preview", template: slot.templateId });
                        }}
                      />
                    ))
                  : null}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div className="min-w-0">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            {String(index + 1).padStart(2, "0")} / {String(COUNT).padStart(2, "0")}
          </p>
          <p className="mt-1 font-serif text-2xl italic text-ink">{current.name}</p>
          <p className="mt-1 max-w-md text-sm leading-6 text-muted">{current.description}</p>
          {/* Announce changes only when the visitor caused them. */}
          <p className="sr-only" aria-live={autoplay ? "off" : "polite"}>
            {current.name}, collection {index + 1} of {COUNT}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {reduced ? null : (
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause automatic rotation" : "Start automatic rotation"}
              className="grid h-11 w-11 place-items-center rounded-full text-muted transition-colors hover:bg-hover hover:text-ink"
            >
              {playing ? <Pause aria-hidden className="h-4 w-4" /> : <Play aria-hidden className="h-4 w-4" />}
            </button>
          )}
          <button
            type="button"
            onClick={() => userGo(index - 1)}
            aria-label="Previous collection"
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-rose"
          >
            <ChevronLeft aria-hidden className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => userGo(index + 1)}
            aria-label="Next collection"
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-rose"
          >
            <ChevronRight aria-hidden className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div className="mt-5 flex gap-2">
        {SIGNATURE_COLLECTIONS.map((c, ci) => (
          <button
            key={c.id}
            type="button"
            onClick={() => userGo(ci)}
            aria-label={`Show ${c.name}`}
            aria-current={ci === index || undefined}
            className="group flex h-6 items-center"
          >
            <span
              className={`block h-[3px] rounded-full transition-all duration-300 motion-reduce:transition-none ${
                ci === index ? "w-10 bg-plum" : "w-5 bg-line group-hover:bg-rose"
              }`}
            />
          </button>
        ))}
      </div>

      {open ? (
        <ShowcaseDialog
          slot={SIGNATURE_COLLECTIONS[open.collection].slots[open.slot]}
          collectionName={SIGNATURE_COLLECTIONS[open.collection].name}
          onClose={() => setOpen(null)}
          onUse={(slot, accent) => chooseShowcaseTemplate(router, slot, accent)}
        />
      ) : null}
    </div>
  );
}

/** Select the template (and colour) in the saved editor state, then open the editor. */
async function chooseShowcaseTemplate(router: ReturnType<typeof useRouter>, slot: ShowcaseSlot, accent: string | null) {
  track("template_selected", { template: slot.templateId, from: "home_showcase" });
  // The store is loaded only now, and only written after it has read this
  // browser's saved resume, so nothing already saved is overwritten.
  const { useResumeStore } = await import("@/store/resumeStore");
  await new Promise<void>((resolve) => {
    if (useResumeStore.persist.hasHydrated()) resolve();
    else useResumeStore.persist.onFinishHydration(() => resolve());
  });
  const s = useResumeStore.getState();
  s.setSelectedTemplateId(slot.templateId);
  s.setSelectedAccentColor(accent);
  router.push("/build");
}

function ShowcaseDialog({
  slot,
  collectionName,
  onClose,
  onUse,
}: {
  slot: ShowcaseSlot;
  collectionName: string;
  onClose: () => void;
  onUse: (slot: ShowcaseSlot, accent: string | null) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const name = TEMPLATE_NAMES[slot.templateId] ?? slot.templateId;
  const meta = getTemplateMeta(slot.templateId);
  const atsSafe = isAtsSafe(slot.templateId);
  const colours = !FIXED_COLOUR_TEMPLATES.includes(slot.templateId);
  const shown = slot.accentColor ?? null;
  const [accent, setAccent] = useState<string | null>(shown);
  const [resume, setResume] = useState<Resume | null>(null);
  const recoloured = accent !== shown;

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  // Redraw the same fictional resume in the chosen colour.
  useEffect(() => {
    if (!recoloured || resume) return;
    let cancelled = false;
    fetch(`/showcase/${slot.example}.json`)
      .then((r) => r.json())
      .then((r: Resume) => !cancelled && setResume(r))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [recoloured, resume, slot.example]);

  const colourName = accent === null ? "Template default" : ACCENT_COLORS.find((c) => c.value === accent)?.name ?? accent;

  return (
    <dialog
      ref={ref}
      aria-labelledby="showcase-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      className="m-auto max-h-[94vh] w-[min(1040px,94vw)] overflow-hidden rounded-2xl border border-line bg-surface p-0 text-ink shadow-xl backdrop:bg-black/55"
    >
      <div className="grid max-h-[94vh] md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="overflow-y-auto bg-blush p-5 sm:p-8">
          <div className="mx-auto max-w-[560px] overflow-hidden rounded-[3px] bg-white shadow-[0_24px_48px_-16px_rgba(48,20,40,0.4)]">
            {recoloured && resume ? (
              <TemplateThumbnail templateId={slot.templateId} resume={resume} accentColor={accent ?? undefined} heightClass="h-auto" scale={2} />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP from scripts/showcase
              <img
                src={src(slot, LARGE)}
                width={LARGE}
                height={Math.round((LARGE * 11) / 8.5)}
                alt={`The ${name} template, filled in with a fictional example resume`}
                className="block aspect-[8.5/11] w-full"
              />
            )}
          </div>
        </div>
        <div className="flex flex-col overflow-y-auto p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-accent-ink">{collectionName}</p>
              <h2 id="showcase-title" className="mt-2 font-serif text-3xl text-ink">
                {name}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close preview"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-muted hover:bg-hover hover:text-ink"
            >
              <X aria-hidden className="h-5 w-5" />
            </button>
          </div>

          <p className="mt-3">
            {atsSafe ? (
              <span className="inline-block rounded-md bg-emerald-50 px-2 py-0.5 font-display text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
                ATS-safe
              </span>
            ) : (
              <span className="text-sm leading-6 text-muted">
                Two-column design. Some applicant tracking systems read columns out of order, so for online
                applications an ATS-safe template is the safer choice.
              </span>
            )}
          </p>

          <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 text-sm">
            <dt className="text-muted">Layout</dt>
            <dd>{LAYOUT_LABELS[meta.layout]}</dd>
            <dt className="text-muted">Good for</dt>
            <dd>{meta.professions.map((p) => PROFESSION_LABELS[p]).join(" · ")}</dd>
            <dt className="text-muted">Level</dt>
            <dd>{meta.levels.map((l) => LEVEL_LABELS[l]).join(" · ")}</dd>
          </dl>

          {colours ? (
            <fieldset className="mt-6">
              <legend className="text-sm text-muted">
                Colour: <span className="text-ink">{colourName}</span>
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {[{ name: "Template default", value: null as string | null }, ...ACCENT_COLORS].map((c) => {
                  const selected = accent === c.value;
                  return (
                    <button
                      key={c.value ?? "default"}
                      type="button"
                      onClick={() => setAccent(c.value)}
                      aria-label={c.name}
                      aria-pressed={selected}
                      title={c.name}
                      className={`grid h-7 w-7 place-items-center rounded-full ring-offset-2 ring-offset-surface ${
                        selected ? "ring-2 ring-plum" : "hover:ring-2 hover:ring-line"
                      }`}
                      style={{ background: c.value ?? "conic-gradient(#d4d4d8 0 25%, #fff 0 50%, #d4d4d8 0 75%, #fff 0)" }}
                    >
                      {selected ? <Check aria-hidden className="h-3.5 w-3.5 text-white mix-blend-difference" /> : null}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ) : null}

          <ul className="mt-6 space-y-2 text-sm leading-6 text-ink">
            {[
              "Edit every section in the builder, with a live preview",
              "Download a PDF in exactly this design",
              "Or an editable Word file in a simple, ATS-friendly layout",
            ].map((f) => (
              <li key={f} className="flex gap-2.5">
                <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-accent-ink" />
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-5 text-muted">The person and details shown are fictional.</p>

          <div className="mt-auto flex flex-col gap-2 pt-8">
            <button
              type="button"
              onClick={() => onUse(slot, accent)}
              className="rounded-lg bg-plum px-5 py-3 font-display text-sm font-semibold text-on-plum transition-colors hover:bg-plum-hover"
            >
              Use this template
            </button>
            <Link
              href="/resume-templates"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-line px-5 py-3 font-display text-sm font-semibold text-ink transition-colors hover:bg-hover"
            >
              Explore all templates <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </dialog>
  );
}
