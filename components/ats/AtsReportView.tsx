"use client";

import { resumeForOutput } from "@/lib/schema/resume";
import { useEffect, useMemo, useState } from "react";
import { IntentLink } from "@/components/site/IntentLink";
import { useRouter } from "next/navigation";
import { useResumeStore } from "@/store/resumeStore";
import { checkResume, type AtsCheck, type CheckStatus } from "@/lib/ats/checkResume";
import { templateName } from "@/templates/names";
import { getTemplateMeta, suggestAtsSafeTemplate } from "@/templates/catalog";
import {
  combinedAiInstruction,
  getFix,
  normalizeDates,
  sortExperienceNewestFirst,
  type AtsFix,
  type EditorSection,
} from "@/lib/ats/fixes";

/** An AI instruction handed to the AI panel, which runs it on open. */
export const PENDING_AI_INSTRUCTION_KEY = "resume-builder:pending-ai-instruction";
import { track } from "@/lib/analytics";

const STATUS_STYLE: Record<CheckStatus, { icon: string; label: string; className: string }> = {
  pass: { icon: "✓", label: "Pass", className: "bg-emerald-100 text-emerald-700" },
  warn: { icon: "!", label: "Improve", className: "bg-amber-100 text-amber-700" },
  fail: { icon: "✕", label: "Fix", className: "bg-red-100 text-red-700" },
};

export function ScoreRing({ score, label }: { score: number; label: string }) {
  const color = score >= 85 ? "#059669" : score >= 70 ? "#4f46e5" : score >= 50 ? "#d97706" : "#dc2626";
  const circumference = 2 * Math.PI * 42;
  return (
    <div className="relative h-28 w-28 flex-none" role="img" aria-label={`${label}: ${score} out of 100`}>
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
        <circle cx="50" cy="50" r="42" fill="none" stroke="#e4e4e7" strokeWidth="10" />
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - score / 100)}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-zinc-900">{score}</span>
        <span className="text-[10px] uppercase tracking-wide text-zinc-500">/ 100</span>
      </div>
    </div>
  );
}

function FixButton({ fix, onFix }: { fix: AtsFix; onFix: (fix: AtsFix) => void }) {
  const base = "mt-2 inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold";
  const style =
    fix.kind === "ai"
      ? `${base} bg-indigo-600 text-white hover:bg-indigo-700`
      : fix.kind === "auto"
        ? `${base} bg-emerald-600 text-white hover:bg-emerald-700`
        : `${base} border border-zinc-300 text-zinc-700 hover:border-indigo-400 hover:text-indigo-700`;
  return (
    <button type="button" onClick={() => onFix(fix)} className={style}>
      {fix.kind === "ai" ? "✨ " : fix.kind === "auto" ? "⚡ " : ""}
      {fix.label}
      {fix.kind === "ai" ? " (1 credit)" : fix.kind === "section" ? " →" : ""}
    </button>
  );
}

function CheckRow({ check, fix, onFix }: { check: AtsCheck; fix: AtsFix | null; onFix: (fix: AtsFix) => void }) {
  const style = STATUS_STYLE[check.status];
  return (
    <li className="flex gap-3 py-3">
      <span
        className={`mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full text-xs font-bold ${style.className}`}
        aria-label={style.label}
      >
        {style.icon}
      </span>
      <div className="min-w-0">
        <p className="text-sm font-medium text-zinc-900">{check.title}</p>
        <p className="text-sm text-zinc-600">{check.detail}</p>
        {check.fix ? (
          <details className="mt-1 text-sm">
            <summary className="cursor-pointer font-medium text-indigo-600 hover:text-indigo-700">
              How to fix
            </summary>
            <p className="mt-1 text-zinc-700">{check.fix}</p>
            <p className="mt-1 text-xs text-zinc-500">Why it matters: {check.why}</p>
          </details>
        ) : null}
        {fix ? (
          <div>
            <FixButton fix={fix} onFix={onFix} />
          </div>
        ) : null}
      </div>
    </li>
  );
}

export function AtsReportView({ inBuilder = false }: { inBuilder?: boolean }) {
  const router = useRouter();
  const resume = useResumeStore((s) => s.resume);
  const templateId = useResumeStore((s) => s.selectedTemplateId);
  const replaceResume = useResumeStore((s) => s.replaceResume);
  const undo = useResumeStore((s) => s.undo);
  const setSelectedTemplateId = useResumeStore((s) => s.setSelectedTemplateId);
  // The last instant fix, so it can be undone from right here.
  const [applied, setApplied] = useState<{ message: string; undo: () => void } | null>(null);

  const report = useMemo(() => {
    const meta = getTemplateMeta(templateId);
    return checkResume(resumeForOutput(resume), {
      templateName: templateName(templateId),
      layout: meta.layout,
      photo: meta.photo,
    });
  }, [resume, templateId]);

  useEffect(() => {
    track("ats_check_viewed", { where: inBuilder ? "builder" : "page" });
  }, [inBuilder]);

  function openSection(section: EditorSection | "ai") {
    if (inBuilder) {
      window.dispatchEvent(new CustomEvent("builder:open-section", { detail: section }));
    } else {
      router.push(`/build?section=${section}`);
    }
  }

  function handleFix(fix: AtsFix) {
    track("ats_fix_clicked", { kind: fix.kind, fix: fix.kind === "auto" ? fix.autoFix : fix.label });
    if (fix.kind === "section") {
      openSection(fix.section);
      return;
    }
    if (fix.kind === "ai") {
      // The AI panel picks this up and runs it; the user still reviews and
      // approves the suggested changes before anything is applied.
      sessionStorage.setItem(PENDING_AI_INSTRUCTION_KEY, fix.instruction);
      openSection("ai");
      return;
    }
    if (fix.autoFix === "ats-template") {
      const previous = templateId;
      const next = suggestAtsSafeTemplate(templateId);
      setSelectedTemplateId(next);
      setApplied({
        message: `Switched to ${templateName(next)}, an ATS-safe template. Your content is unchanged.`,
        undo: () => setSelectedTemplateId(previous),
      });
      return;
    }
    // replaceResume snapshots the current resume, so the store's undo
    // restores it exactly.
    const next = fix.autoFix === "sort-experience" ? sortExperienceNewestFirst(resume) : normalizeDates(resume);
    replaceResume(next, { keepExampleOrigin: true });
    // A year on its own ("2018") can't be converted without inventing a
    // month — say so rather than leaving the user wondering why the check
    // still warns.
    const yearOnly = [...next.experience, ...next.education].some((e) =>
      [e.startDate, e.endDate].some((d) => !!d && /^\d{4}$/.test(d.trim()))
    );
    setApplied({
      message:
        fix.autoFix === "sort-experience"
          ? "Roles sorted with the most recent first."
          : `Dates converted to one format (e.g. “Mar 2021”).${
              yearOnly ? " Some dates are just a year — add the month in Experience/Education to finish." : ""
            }`,
      undo,
    });
  }

  const allChecks = report.categories.flatMap((c) => c.checks);
  const fixAllInstruction = combinedAiInstruction(allChecks);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-4 rounded-xl border border-zinc-200 bg-white p-5 sm:flex-row sm:items-start">
        <ScoreRing score={report.score} label="ATS readiness score" />
        <div className="flex-1 text-center sm:text-left">
          <p className="text-lg font-semibold text-zinc-900">ATS readiness: {report.grade}</p>
          <p className="mt-1 text-sm text-zinc-600">
            Based on {report.categories.reduce((n, c) => n + c.checks.filter((k) => k.weight > 0).length, 0)}{" "}
            checks of structure, content and formatting that Applicant Tracking Systems and
            recruiters rely on. This is a guide, not a guarantee — every employer&apos;s system is
            different.
          </p>
          {report.topFixes.length ? (
            <div className="mt-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                Top fixes
              </p>
              <ol className="mt-1 list-decimal space-y-1 pl-5 text-left text-sm text-zinc-800">
                {report.topFixes.map((f) => (
                  <li key={f.id}>
                    <span className="font-medium">{f.title}:</span> {f.fix}{" "}
                    {(() => {
                      const fix = getFix(f, resume);
                      return fix ? (
                        <button
                          type="button"
                          onClick={() => handleFix(fix)}
                          className="font-semibold text-indigo-600 hover:text-indigo-700"
                        >
                          {fix.label}
                        </button>
                      ) : null;
                    })()}
                  </li>
                ))}
              </ol>
            </div>
          ) : (
            <p className="mt-3 text-sm font-medium text-emerald-700">
              No issues found. Next, check how well it matches a specific job.
            </p>
          )}
          {fixAllInstruction ? (
            <button
              type="button"
              onClick={() => handleFix({ kind: "ai", label: "Fix all writing issues", instruction: fixAllInstruction })}
              className="mt-4 mr-2 inline-block rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              ✨ Fix all writing issues with AI (1 credit)
            </button>
          ) : null}
          {!inBuilder ? (
            <IntentLink
              href="/build"
              className="mt-4 inline-block rounded-md border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 hover:border-indigo-400"
            >
              Open the editor
            </IntentLink>
          ) : null}
        </div>
      </div>

      {applied ? (
        <div role="status" className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          <span>✓ {applied.message}</span>
          <span className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                applied.undo();
                setApplied(null);
              }}
              className="font-semibold underline"
            >
              Undo
            </button>
            <button type="button" onClick={() => setApplied(null)} aria-label="Dismiss" className="text-emerald-700">
              ×
            </button>
          </span>
        </div>
      ) : null}

      <p className="text-xs text-zinc-500">
        <span className="font-semibold text-emerald-700">⚡ Instant</span> fixes apply immediately and can be undone.{" "}
        <span className="font-semibold text-indigo-700">✨ AI</span> fixes only reword what&apos;s already in your
        resume — you review every change before it&apos;s applied. Missing facts (dates, numbers, contact details)
        are yours to add.
      </p>

      <div className="grid gap-4 lg:grid-cols-2">
        {report.categories.map((cat) => (
          <section key={cat.id} className="rounded-xl border border-zinc-200 bg-white p-4" aria-labelledby={`ats-${cat.id}`}>
            <div className="flex items-center justify-between">
              <h3 id={`ats-${cat.id}`} className="text-sm font-semibold text-zinc-900">
                {cat.label}
              </h3>
              <span className="text-sm font-semibold text-zinc-700">{cat.score}%</span>
            </div>
            <ul className="divide-y divide-zinc-100">
              {cat.checks.map((check) => (
                <CheckRow key={check.id} check={check} fix={getFix(check, resume)} onFix={handleFix} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
