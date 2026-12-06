"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useResumeStore } from "@/store/resumeStore";
import { TipJarToast } from "./TipJarToast";
import { track } from "@/lib/analytics";
import { presentSamples, unchangedSamples } from "@/lib/exampleDraft";
import { ExampleExportCheck } from "./ExampleExportCheck";

type ExportFormat = "pdf" | "docx";

export function ExportButtons() {
  const router = useRouter();
  const resume = useResumeStore((s) => s.resume);
  const selectedTemplateId = useResumeStore((s) => s.selectedTemplateId);
  const selectedAccentColor = useResumeStore((s) => s.selectedAccentColor);
  const paperSize = useResumeStore((s) => s.paperSize);
  const exampleOrigin = useResumeStore((s) => s.exampleOrigin);
  const exampleAccuracyConfirmed = useResumeStore((s) => s.exampleAccuracyConfirmed);
  const confirmExampleAccuracy = useResumeStore((s) => s.confirmExampleAccuracy);
  // The format waiting on the example-draft accuracy check, if it is open.
  const [checking, setChecking] = useState<ExportFormat | null>(null);
  // A resume still built from an example (undo or a new resume clears it).
  const fromExample = exampleOrigin && presentSamples(exampleOrigin, resume) > 0 ? exampleOrigin : null;

  function requestExport(format: ExportFormat) {
    if (fromExample && !exampleAccuracyConfirmed) {
      setChecking(format);
      return;
    }
    void handleExport(format);
  }
  const [loading, setLoading] = useState<ExportFormat | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showTipJar, setShowTipJar] = useState(false);

  async function handleExport(format: ExportFormat) {
    setLoading(format);
    setError(null);
    try {
      const res = await fetch(`/api/export/${format}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resume,
          templateId: selectedTemplateId,
          accentColor: selectedAccentColor ?? undefined,
          paperSize,
        }),
      });

      if (res.status === 401) {
        // The builder is open to everyone — only downloading requires an
        // account. Resume content stays in localStorage, so it's untouched
        // when the user comes back after signing in.
        track("export_signin_prompt", { format });
        router.push("/login?callbackUrl=/build");
        return;
      }

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? `Export failed (${res.status})`);
      }

      const blob = await res.blob();
      const disposition = res.headers.get("Content-Disposition") ?? "";
      const fileName = disposition.match(/filename="([^"]+)"/)?.[1] ?? `resume.${format}`;

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      link.click();
      // Revoking synchronously can cancel the download in some browsers
      // (notably Safari) before it has started reading the blob.
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      track("export_succeeded", { format, template: selectedTemplateId, example: fromExample?.slug });
      setShowTipJar(true);
    } catch (err) {
      track("export_failed", { format });
      setError(err instanceof Error ? err.message : "Export failed");
    } finally {
      setLoading(null);
    }
  }

  const isNearEmpty = !resume.contact.fullName.trim();

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => requestExport("pdf")}
        disabled={loading !== null}
        title={isNearEmpty ? "Add your name in the Contact tab first" : undefined}
        className="rounded-md bg-plum px-3 py-1.5 font-display text-sm font-semibold text-on-plum transition-colors hover:bg-plum-hover disabled:opacity-50"
      >
        {loading === "pdf" ? "Exporting…" : <><span className="hidden sm:inline">Download </span>PDF</>}
      </button>
      <button
        type="button"
        onClick={() => requestExport("docx")}
        disabled={loading !== null}
        title={isNearEmpty ? "Add your name in the Contact tab first" : undefined}
        className="rounded-md border border-line px-3 py-1.5 font-display text-sm font-medium text-ink transition-colors hover:bg-hover disabled:opacity-50"
      >
        {loading === "docx" ? "Exporting…" : <><span className="hidden sm:inline">Download </span>Word</>}
      </button>
      {error ? (
        <span className="text-xs text-red-600">{error}</span>
      ) : isNearEmpty ? (
        <span className="text-xs text-amber-600">Add your name before exporting</span>
      ) : null}
      {checking && fromExample ? (
        <ExampleExportCheck
          exampleTitle={fromExample.title}
          unchanged={unchangedSamples(fromExample, resume)}
          formatLabel={checking === "pdf" ? "PDF" : "Word"}
          onClose={() => setChecking(null)}
          onConfirm={() => {
            const format = checking;
            confirmExampleAccuracy();
            setChecking(null);
            track("example_accuracy_confirmed", { example: fromExample.slug });
            void handleExport(format);
          }}
        />
      ) : null}
      {showTipJar ? <TipJarToast onClose={() => setShowTipJar(false)} /> : null}
    </div>
  );
}
