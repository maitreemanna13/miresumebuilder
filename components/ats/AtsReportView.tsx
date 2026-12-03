"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import { useResumeStore } from "@/store/resumeStore";
import { checkResume, type AtsCheck, type CheckStatus } from "@/lib/ats/checkResume";
import { getTemplate } from "@/templates/registry";
import { getTemplateMeta } from "@/templates/catalog";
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

function CheckRow({ check }: { check: AtsCheck }) {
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
      </div>
    </li>
  );
}

export function AtsReportView({ inBuilder = false }: { inBuilder?: boolean }) {
  const resume = useResumeStore((s) => s.resume);
  const templateId = useResumeStore((s) => s.selectedTemplateId);

  const report = useMemo(() => {
    const meta = getTemplateMeta(templateId);
    return checkResume(resume, {
      templateName: getTemplate(templateId).name,
      layout: meta.layout,
      photo: meta.photo,
    });
  }, [resume, templateId]);

  useEffect(() => {
    track("ats_check_viewed", { where: inBuilder ? "builder" : "page" });
  }, [inBuilder]);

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
                    <span className="font-medium">{f.title}:</span> {f.fix}
                  </li>
                ))}
              </ol>
            </div>
          ) : (
            <p className="mt-3 text-sm font-medium text-emerald-700">
              No issues found. Next, check how well it matches a specific job.
            </p>
          )}
          {!inBuilder ? (
            <Link
              href="/build"
              className="mt-4 inline-block rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Fix these in the editor
            </Link>
          ) : null}
        </div>
      </div>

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
                <CheckRow key={check.id} check={check} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
