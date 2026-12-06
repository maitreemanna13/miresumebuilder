"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import { useResumeStore } from "@/store/resumeStore";
import type { Resume } from "@/lib/schema/resume";
import { originFor, unchangedSamples } from "@/lib/exampleDraft";
import { track } from "@/lib/analytics";

/** Does the resume in this browser hold anything the user would lose? */
function hasContent(r: Resume): boolean {
  const name = r.contact.fullName.trim();
  return Boolean(
    (name && name !== "Your Name") ||
      r.summary.trim() ||
      r.experience.length ||
      r.education.length ||
      r.skills.length ||
      r.projects.length ||
      r.certifications.length ||
      r.awards.length ||
      r.languages.length ||
      r.customSection.items.length
  );
}

type Loaded = { slug: string; title: string; templateId?: string; draft: Resume };

/**
 * "Use this example": loads the example's sample resume into the editor as a
 * new draft, with the example's recommended template. No AI and no credits.
 * The editor keeps one resume per browser, so replacing a resume the user has
 * worked on always asks first (and stays undoable in the editor).
 *
 * The example page passes the draft in; cards in the library fetch it from
 * the prerendered /api/resume-examples/[slug] so the library page doesn't
 * ship every example's content.
 */
export function UseExampleButton({
  slug,
  title,
  draft,
  templateId,
  variant = "primary",
  source = "page",
}: {
  slug: string;
  title: string;
  draft?: Resume;
  templateId?: string;
  variant?: "primary" | "compact";
  /** Where the button is, for analytics: the example page, library or homepage. */
  source?: "page" | "library" | "home";
}) {
  const router = useRouter();
  const [pending, setPending] = useState<Loaded | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load(): Promise<Loaded> {
    if (draft) return { slug, title, templateId, draft };
    const res = await fetch(`/api/resume-examples/${slug}`);
    if (!res.ok) throw new Error(`Couldn't load the example (${res.status})`);
    return res.json();
  }

  function start(ex: Loaded) {
    const store = useResumeStore.getState();
    store.replaceResume(ex.draft, { exampleOrigin: originFor(ex.slug, ex.title, ex.draft) });
    if (ex.templateId) store.setSelectedTemplateId(ex.templateId);
    store.setDocumentName("");
    track("example_draft_created", { example: ex.slug, source });
    track("journey_start", { journey: "example", example: ex.slug });
    router.push("/build?section=contact");
  }

  async function onClick() {
    setError(null);
    setLoading(true);
    track("example_use", { example: slug, source });
    try {
      const ex = await load();
      const { resume, exampleOrigin } = useResumeStore.getState();
      // A draft from another example that the user hasn't touched yet is not
      // their resume, so it's replaced without asking. Anything else asks.
      const untouchedExample =
        exampleOrigin !== null &&
        unchangedSamples(exampleOrigin, resume).length === exampleOrigin.fields.length;
      if (hasContent(resume) && !untouchedExample) setPending(ex);
      else start(ex);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't load the example");
    } finally {
      setLoading(false);
    }
  }

  const className =
    variant === "primary"
      ? "inline-flex items-center justify-center gap-2 rounded-lg bg-plum px-6 py-3.5 font-display text-sm font-semibold text-on-plum shadow-sm transition-colors hover:bg-plum-hover disabled:opacity-70"
      : "inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-plum px-3 py-2 font-display text-sm font-semibold text-on-plum transition-colors hover:bg-plum-hover disabled:opacity-70";

  return (
    <>
      <button type="button" onClick={onClick} disabled={loading} className={className} aria-label={variant === "compact" ? `Use the ${title}` : undefined}>
        Use this example
        {loading ? <Loader2 aria-hidden className="h-4 w-4 animate-spin" /> : <ArrowRight aria-hidden className="h-4 w-4" />}
      </button>
      {error ? (
        <p role="alert" className="text-xs text-red-600">
          {error}
        </p>
      ) : null}
      {pending ? (
        <ReplaceDialog
          exampleTitle={pending.title}
          onCancel={() => setPending(null)}
          onReplace={() => {
            const ex = pending;
            setPending(null);
            start(ex);
          }}
        />
      ) : null}
    </>
  );
}

function ReplaceDialog({ exampleTitle, onCancel, onReplace }: { exampleTitle: string; onCancel: () => void; onReplace: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const current = useResumeStore((s) => s.documentName.trim() || s.resume.contact.fullName.trim() || "your current resume");

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={onCancel}
      className="m-auto w-[min(30rem,calc(100vw-2rem))] rounded-xl border border-line bg-surface p-0 text-ink shadow-xl backdrop:bg-black/40"
    >
      <div className="p-6">
        <h2 id={titleId} className="font-display text-lg font-semibold">
          Replace the resume in this browser?
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          This browser keeps one resume at a time. Starting from the {exampleTitle.replace(/ Resume Example$/i, "")}{" "}
          example replaces <strong className="font-semibold text-ink">{current}</strong>. If you change your mind, Undo in
          the editor brings it back. To keep a copy, download it first.
        </p>
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Link
            href="/build"
            className="rounded-md px-4 py-2 text-center font-display text-sm font-medium text-accent-ink hover:underline"
          >
            Open my current resume
          </Link>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md border border-line px-4 py-2 font-display text-sm font-medium transition-colors hover:bg-hover"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onReplace}
            className="rounded-md bg-plum px-4 py-2 font-display text-sm font-semibold text-on-plum transition-colors hover:bg-plum-hover"
          >
            Replace with example
          </button>
        </div>
      </div>
    </dialog>
  );
}
