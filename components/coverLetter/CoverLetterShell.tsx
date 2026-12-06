"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { Check, FileUser, Redo2, Undo2 } from "lucide-react";
import { Logo } from "@/components/site/SiteHeader";
import { ThemeToggle } from "@/components/brand/ThemeToggle";
import { UserMenu } from "@/components/auth/UserMenu";
import { PreviewErrorBoundary } from "@/components/builder/PreviewErrorBoundary";
import { useResumeStore } from "@/store/resumeStore";
import { unchangedSamples } from "@/lib/exampleDraft";
import { useCoverLetterStore } from "@/store/coverLetterStore";
import { senderFromContact } from "@/lib/schema/coverLetter";
import { track } from "@/lib/analytics";
import { CoverLetterForm } from "./CoverLetterForm";
import { useLetterLook } from "./useLetterLook";

// The preview pulls in pdf.js, which touches browser-only APIs as soon as it
// loads; like the resume editor's PreviewPane, keep it out of the server render.
const CoverLetterPreview = dynamic(() => import("./CoverLetterPreview").then((m) => m.CoverLetterPreview), {
  ssr: false,
  loading: () => <div className="flex h-full w-full items-center justify-center text-sm text-zinc-400">Loading…</div>,
});

const ICON_BTN =
  "inline-flex h-9 items-center gap-1.5 rounded-md px-2.5 font-display text-sm font-medium text-muted transition-colors hover:bg-hover hover:text-ink disabled:pointer-events-none disabled:opacity-40";

function isTypingTarget(el: EventTarget | null): boolean {
  return el instanceof HTMLElement && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));
}

type Format = "pdf" | "docx";

function DownloadButtons() {
  const router = useRouter();
  const { design, accent } = useLetterLook();
  const [loading, setLoading] = useState<Format | null>(null);
  const [error, setError] = useState<string | null>(null);
  const hasName = useResumeStore((s) => !!s.resume.contact.fullName.trim());

  async function download(format: Format) {
    // The letterhead comes from the resume. If that resume started from a
    // resume example and still has the sample person's details, say so.
    const { resume: current, exampleOrigin } = useResumeStore.getState();
    const sampleContact = exampleOrigin
      ? unchangedSamples(exampleOrigin, current).filter((f) => f.section === "contact")
      : [];
    if (
      sampleContact.length &&
      !window.confirm(
        `Your contact details still hold sample content from a resume example (${sampleContact
          .map((f) => f.label.toLowerCase())
          .join(", ")}). Download the letter anyway?`
      )
    ) {
      return;
    }
    setLoading(format);
    setError(null);
    try {
      const { letter } = useCoverLetterStore.getState();
      const { resume, paperSize } = useResumeStore.getState();
      const res = await fetch("/api/export/cover-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ format, letter, sender: senderFromContact(resume.contact), design, accentColor: accent, paperSize }),
      });
      if (res.status === 401) {
        // Downloading needs an account; the letter stays saved in this browser.
        track("export_signin_prompt", { format, doc: "cover_letter" });
        router.push("/login?callbackUrl=/cover-letter");
        return;
      }
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? `Download failed (${res.status})`);
      }
      const blob = await res.blob();
      const name = res.headers.get("Content-Disposition")?.match(/filename="([^"]+)"/)?.[1] ?? `cover-letter.${format}`;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      track("export_succeeded", { format, doc: "cover_letter" });
    } catch (err) {
      track("export_failed", { format, doc: "cover_letter" });
      setError(err instanceof Error ? err.message : "Download failed");
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => download("pdf")}
        disabled={loading !== null}
        title={hasName ? undefined : "Add your name under Your details first"}
        className="rounded-md bg-plum px-3 py-1.5 font-display text-sm font-semibold text-on-plum transition-colors hover:bg-plum-hover disabled:opacity-50"
      >
        {loading === "pdf" ? "Preparing…" : <><span className="hidden sm:inline">Download </span>PDF</>}
      </button>
      <button
        type="button"
        onClick={() => download("docx")}
        disabled={loading !== null}
        className="rounded-md border border-line px-3 py-1.5 font-display text-sm font-medium text-ink transition-colors hover:bg-hover disabled:opacity-50"
      >
        {loading === "docx" ? "Preparing…" : <><span className="hidden sm:inline">Download </span>Word</>}
      </button>
      {error ? (
        <span role="alert" className="text-xs text-red-600">{error}</span>
      ) : !hasName ? (
        <span className="hidden text-xs text-amber-600 lg:inline">Add your name before downloading</span>
      ) : null}
    </div>
  );
}

function Toolbar() {
  const undo = useCoverLetterStore((s) => s.undo);
  const redo = useCoverLetterStore((s) => s.redo);
  const canUndo = useCoverLetterStore((s) => s.undoStack.length > 0);
  const canRedo = useCoverLetterStore((s) => s.redoStack.length > 0);

  // Ctrl/Cmd+Z undoes letter edits, except inside a text field (the browser's own undo wins there).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || isTypingTarget(e.target)) return;
      const key = e.key.toLowerCase();
      if (key === "z" && !e.shiftKey) {
        e.preventDefault();
        undo();
      } else if ((key === "z" && e.shiftKey) || key === "y") {
        e.preventDefault();
        redo();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undo, redo]);

  return (
    <header className="flex shrink-0 flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-line bg-surface px-3 py-2 sm:px-4">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <Logo />
        <span aria-hidden className="hidden h-5 w-px bg-line sm:block" />
        <h1 className="font-display text-sm font-semibold text-ink">Cover letter</h1>
        <span role="status" className="hidden items-center gap-1 text-xs text-muted md:inline-flex">
          <Check aria-hidden className="h-3.5 w-3.5 text-emerald-600" /> Saved in this browser
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-1">
        <button type="button" onClick={undo} disabled={!canUndo} aria-label="Undo" title="Undo (Ctrl+Z)" className={ICON_BTN}>
          <Undo2 aria-hidden className="h-4 w-4" />
        </button>
        <button type="button" onClick={redo} disabled={!canRedo} aria-label="Redo" title="Redo (Ctrl+Shift+Z)" className={ICON_BTN}>
          <Redo2 aria-hidden className="h-4 w-4" />
        </button>
        <Link href="/build" className={ICON_BTN} title="Back to your resume">
          <FileUser aria-hidden className="h-4 w-4" />
          <span className="hidden sm:inline">Resume</span>
        </Link>
        <span aria-hidden className="mx-1 hidden h-5 w-px bg-line md:block" />
        <DownloadButtons />
        <ThemeToggle />
        <UserMenu />
      </div>
    </header>
  );
}

const TABS = [
  { id: "edit", label: "Edit" },
  { id: "preview", label: "Preview" },
] as const;

export function CoverLetterShell() {
  const [tab, setTab] = useState<"edit" | "preview">("edit");

  useEffect(() => {
    track("cover_letter_opened");
  }, []);

  return (
    <div className="flex h-full flex-col">
      <Toolbar />
      <div role="tablist" aria-label="Cover letter views" className="flex shrink-0 border-b border-line bg-surface md:hidden">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 border-b-2 py-2.5 font-display text-sm font-medium ${
              tab === t.id ? "border-plum text-accent-ink" : "border-transparent text-muted"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="flex min-h-0 flex-1">
        <aside
          aria-label="Cover letter details"
          className={`min-h-0 w-full shrink-0 flex-col overflow-y-auto border-line bg-page md:flex md:w-[440px] md:border-r lg:w-[500px] ${
            tab === "edit" ? "flex" : "hidden"
          }`}
        >
          <CoverLetterForm />
        </aside>
        <section aria-label="Live preview" className={`min-h-0 min-w-0 flex-1 flex-col md:flex ${tab === "preview" ? "flex" : "hidden"}`}>
          <PreviewErrorBoundary>
            <CoverLetterPreview />
          </PreviewErrorBoundary>
        </section>
      </div>
    </div>
  );
}
