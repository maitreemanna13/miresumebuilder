"use client";

import { Logo } from "@/components/site/SiteHeader";
import { useResumeStore } from "@/store/resumeStore";
import { BuilderShell } from "@/components/builder/BuilderShell";
import { ExportButtons } from "@/components/builder/ExportButtons";
import { UploadDropzone } from "@/components/upload/UploadDropzone";
import { UserMenu } from "@/components/auth/UserMenu";
import { ThemeToggle } from "@/components/brand/ThemeToggle";
import { SAMPLE_RESUME } from "@/lib/sampleResume";
import type { Resume } from "@/lib/schema/resume";

export default function BuildPage() {
  const hasHydrated = useResumeStore((s) => s.hasHydrated);
  const fullName = useResumeStore((s) => s.resume.contact.fullName);
  const replaceResume = useResumeStore((s) => s.replaceResume);

  if (!hasHydrated) {
    return <div className="p-8 text-sm text-zinc-500">Loading…</div>;
  }

  function handleExtracted(resume: Resume) {
    if (fullName.trim()) {
      const confirmed = window.confirm(
        "This will replace your current resume with the uploaded one. Continue?"
      );
      if (!confirmed) return;
    }
    replaceResume(resume);
  }

  return (
    <div className="flex h-screen flex-col bg-page">
      <header className="flex flex-wrap items-center justify-between gap-y-2 border-b border-line bg-surface px-3 py-2.5 sm:px-6">
        <div className="flex items-center gap-4">
          <Logo />
          <span className="hidden border-l border-line pl-4 font-display text-sm font-medium text-muted sm:inline">
            Resume editor
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <UploadDropzone onExtracted={handleExtracted} />
          <button
            type="button"
            onClick={() => replaceResume(SAMPLE_RESUME)}
            className="rounded-md px-3 py-1.5 text-sm text-zinc-600 hover:bg-zinc-100 hover:text-indigo-700"
          >
            Load sample data
          </button>
          <ExportButtons />
          <ThemeToggle />
          <UserMenu />
        </div>
      </header>
      <div className="flex-1 overflow-hidden">
        <BuilderShell />
      </div>
    </div>
  );
}
