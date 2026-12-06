"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  Eye,
  EyeOff,
  FileText,
  LayoutTemplate,
  Mail,
  MoreHorizontal,
  Redo2,
  Sparkles,
  Undo2,
} from "lucide-react";
import { Logo } from "@/components/site/SiteHeader";
import { ThemeToggle } from "@/components/brand/ThemeToggle";
import { UserMenu } from "@/components/auth/UserMenu";
import { UploadDropzone } from "@/components/upload/UploadDropzone";
import { useResumeStore } from "@/store/resumeStore";
import { useEditorUiStore } from "@/store/editorUiStore";
import { getTemplate } from "@/templates/registry";
import { SAMPLE_RESUME } from "@/lib/sampleResume";
import type { Resume } from "@/lib/schema/resume";
import { ExportButtons } from "./ExportButtons";
import { ColorPicker } from "./ColorPicker";
import { PAPER_SIZES } from "@/lib/paperSize";

const ICON_BTN =
  "inline-flex h-9 items-center gap-1.5 rounded-md px-2.5 font-display text-sm font-medium text-muted transition-colors hover:bg-hover hover:text-ink disabled:pointer-events-none disabled:opacity-40";

function isTypingTarget(el: EventTarget | null): boolean {
  if (!(el instanceof HTMLElement)) return false;
  return el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName);
}

function ResumeName() {
  const documentName = useResumeStore((s) => s.documentName);
  const fullName = useResumeStore((s) => s.resume.contact.fullName);
  const setDocumentName = useResumeStore((s) => s.setDocumentName);
  const fallback = `${fullName.trim() || "Untitled"} — Resume`;

  return (
    <input
      value={documentName}
      placeholder={fallback}
      onChange={(e) => setDocumentName(e.target.value)}
      aria-label="Resume name"
      title="Rename this resume"
      className="w-[min(14rem,40vw)] truncate rounded-md border border-transparent bg-transparent px-2 py-1 font-display text-sm font-semibold text-ink placeholder:text-ink hover:border-line focus:border-line focus:bg-surface focus:outline-none"
    />
  );
}

/** localStorage writes are synchronous, so "saved" is true the moment an edit lands. */
function SaveStatus() {
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const unsubscribe = useResumeStore.subscribe((state, prev) => {
      if (state.resume === prev.resume) return;
      setSaving(true);
      clearTimeout(timer);
      timer = setTimeout(() => setSaving(false), 700);
    });
    return () => {
      unsubscribe();
      clearTimeout(timer);
    };
  }, []);

  return (
    <span role="status" className="hidden items-center gap-1 text-xs text-muted md:inline-flex">
      {saving ? (
        "Saving…"
      ) : (
        <>
          <Check aria-hidden className="h-3.5 w-3.5 text-emerald-600" /> Saved in this browser
        </>
      )}
    </span>
  );
}

function PageSettings() {
  const paperSize = useResumeStore((s) => s.paperSize);
  const setPaperSize = useResumeStore((s) => s.setPaperSize);
  return (
    <fieldset className="p-4">
      <legend className="mb-2 text-xs font-medium text-zinc-500">Paper size</legend>
      <div className="flex flex-col gap-1">
        {PAPER_SIZES.map((p) => (
          <label key={p.id} className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm text-ink hover:bg-hover">
            <input
              type="radio"
              name="paper-size"
              checked={paperSize === p.id}
              onChange={() => setPaperSize(p.id)}
              className="accent-[var(--plum)]"
            />
            {p.label}
          </label>
        ))}
      </div>
      <p className="mt-3 text-xs leading-5 text-muted">
        Used for the preview, PDF and Word downloads. Most employers in India expect A4.
      </p>
    </fieldset>
  );
}

function Popover({
  label,
  icon,
  children,
  disabled,
  title,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  disabled?: boolean;
  title?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        disabled={disabled}
        title={title}
        onClick={() => setOpen((o) => !o)}
        className={ICON_BTN}
      >
        {icon}
        <span className="hidden 2xl:inline">{label}</span>
        <ChevronDown aria-hidden className="h-3.5 w-3.5" />
      </button>
      {open ? (
        <div className="absolute right-0 top-11 z-50 w-[300px] overflow-hidden rounded-xl border border-line bg-surface shadow-lg">
          {children}
        </div>
      ) : null}
    </div>
  );
}

export function EditorToolbar({ onOpenSection }: { onOpenSection: (id: "template") => void }) {
  const undo = useResumeStore((s) => s.undo);
  const redo = useResumeStore((s) => s.redo);
  const canUndo = useResumeStore((s) => s.undoStack.length > 0);
  const canRedo = useResumeStore((s) => s.redoStack.length > 0);
  const fullName = useResumeStore((s) => s.resume.contact.fullName);
  const replaceResume = useResumeStore((s) => s.replaceResume);
  const templateId = useResumeStore((s) => s.selectedTemplateId);
  const accent = useResumeStore((s) => s.selectedAccentColor);
  const previewMode = useEditorUiStore((s) => s.previewMode);
  const setPreviewMode = useEditorUiStore((s) => s.setPreviewMode);
  const toggleAiPanel = useEditorUiStore((s) => s.toggleAiPanel);
  const template = getTemplate(templateId);

  // Ctrl/Cmd+Z and Ctrl/Cmd+Shift+Z (or Ctrl+Y) undo resume edits — but
  // inside a text field the browser's own undo for that field wins.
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

  function handleExtracted(resume: Resume) {
    if (fullName.trim() && !window.confirm("This will replace your current resume with the uploaded one. You can undo this. Continue?")) {
      return;
    }
    replaceResume(resume);
  }

  return (
    <header className="flex shrink-0 flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-line bg-surface px-3 py-2 sm:px-4">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <Logo />
        <span aria-hidden className="hidden h-5 w-px bg-line sm:block" />
        <ResumeName />
        <SaveStatus />
      </div>

      <div className="flex flex-wrap items-center gap-1">
        <div className="hidden items-center gap-0.5 md:flex">
          <button type="button" onClick={undo} disabled={!canUndo} aria-label="Undo" title="Undo (Ctrl+Z)" className={ICON_BTN}>
            <Undo2 aria-hidden className="h-4 w-4" />
          </button>
          <button type="button" onClick={redo} disabled={!canRedo} aria-label="Redo" title="Redo (Ctrl+Shift+Z)" className={ICON_BTN}>
            <Redo2 aria-hidden className="h-4 w-4" />
          </button>
          <span aria-hidden className="mx-1 h-5 w-px bg-line" />
          <button type="button" onClick={() => onOpenSection("template")} className={ICON_BTN} title={`Template: ${template.name}`}>
            <LayoutTemplate aria-hidden className="h-4 w-4" />
            <span className="hidden 2xl:inline">Template</span>
          </button>
          <Popover
            label="Colour"
            disabled={!template.supportsAccentColor}
            title={template.supportsAccentColor ? "Accent colour" : `${template.name} has a fixed colour scheme`}
            icon={
              <span
                aria-hidden
                className="h-4 w-4 rounded-full ring-1 ring-line"
                style={{ background: accent ?? "conic-gradient(#702d55,#c77d9b,#2b3a55,#0f766e,#702d55)" }}
              />
            }
          >
            <ColorPicker />
          </Popover>
          <Popover label="Page" title="Page settings" icon={<FileText aria-hidden className="h-4 w-4" />}>
            <PageSettings />
          </Popover>
          <button
            type="button"
            onClick={() => setPreviewMode(!previewMode)}
            aria-pressed={previewMode}
            className={ICON_BTN}
            title={previewMode ? "Back to editing" : "Preview the full page"}
          >
            {previewMode ? <EyeOff aria-hidden className="h-4 w-4" /> : <Eye aria-hidden className="h-4 w-4" />}
            <span className="hidden 2xl:inline">{previewMode ? "Exit preview" : "Preview"}</span>
          </button>
          <button type="button" onClick={toggleAiPanel} className={ICON_BTN} title="Show or hide the AI assistant">
            <Sparkles aria-hidden className="h-4 w-4" />
            <span className="hidden 2xl:inline">AI Assistant</span>
          </button>
          <Link href="/cover-letter" className={ICON_BTN} title="Write a matching cover letter">
            <Mail aria-hidden className="h-4 w-4" />
            <span className="hidden 2xl:inline">Cover letter</span>
          </Link>
        </div>
          <Popover label="More" icon={<MoreHorizontal aria-hidden className="h-4 w-4" />}>
            <div className="flex flex-col p-2">
              <UploadDropzone onExtracted={handleExtracted} />
              <button
                type="button"
                onClick={() => replaceResume(SAMPLE_RESUME)}
                className="rounded-md px-3 py-1.5 text-left text-sm text-zinc-600 hover:bg-zinc-100 hover:text-indigo-700"
              >
                Load sample data
              </button>
            </div>
          </Popover>
        <span aria-hidden className="mx-1 hidden h-5 w-px bg-line md:block" />
        <ExportButtons />
        <ThemeToggle />
        <UserMenu />
      </div>
    </header>
  );
}
