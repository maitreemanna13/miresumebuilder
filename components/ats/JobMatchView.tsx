"use client";

import { resumeForOutput } from "@/lib/schema/resume";
import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { useResumeStore } from "@/store/resumeStore";
import { matchJobDescription, type JobMatch } from "@/lib/ats/keywords";
import { resumeToText } from "@/lib/ats/checkResume";
import { ScoreRing } from "./AtsReportView";
import { CharCount } from "@/components/ui/CharCount";
import { track } from "@/lib/analytics";

export const PENDING_JD_KEY = "resume-builder:pending-job-description";
const MAX_JD = 8000;

/**
 * Paste a job description → see which of its keywords your resume already
 * covers. Missing keywords come with an explicit "only if true" warning:
 * the goal is to surface genuine experience you forgot to mention, never
 * to stuff in skills you don't have.
 */
export function JobMatchView({ onTailor }: { onTailor?: (jobDescription: string) => void }) {
  const countId = useId();
  const router = useRouter();
  const resume = useResumeStore((s) => s.resume);
  const [jd, setJd] = useState("");
  const [result, setResult] = useState<JobMatch | null>(null);

  function run() {
    if (!jd.trim()) return;
    const match = matchJobDescription(resumeToText(resumeForOutput(resume)), jd);
    setResult(match);
    track("jd_match_run", { bucket: Math.floor(match.score / 20) * 20, keywords: match.keywords.length });
  }

  function tailor() {
    track("tailor_handoff", { from: onTailor ? "builder" : "page" });
    if (onTailor) {
      onTailor(jd);
      return;
    }
    // Job descriptions can be long; sessionStorage keeps it out of the URL
    // (and out of analytics/server logs) on the way to the editor.
    sessionStorage.setItem(PENDING_JD_KEY, jd);
    router.push("/build?section=ai");
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <label htmlFor="jd-input" className="text-sm font-medium text-zinc-800">
          Paste the job description
        </label>
        <textarea
          id="jd-input"
          rows={8}
          maxLength={MAX_JD}
          aria-describedby={countId}
          value={jd}
          onChange={(e) => setJd(e.target.value)}
          placeholder="Paste the full job posting — responsibilities and requirements."
          className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
        />
        <CharCount id={countId} length={jd.length} max={MAX_JD} />
        <p className="text-xs text-zinc-500">Analysed on your device — the job description isn&apos;t uploaded.</p>
        <button
          type="button"
          onClick={run}
          disabled={!jd.trim()}
          className="self-start rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          Check keyword match
        </button>
      </div>

      {result ? (
        result.keywords.length === 0 ? (
          <p className="text-sm text-zinc-600">
            We couldn&apos;t find distinct skills or keywords in that text. Try pasting the full
            posting, including the requirements section.
          </p>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col items-center gap-4 rounded-xl border border-zinc-200 bg-white p-5 sm:flex-row sm:items-start">
              <ScoreRing score={result.score} label="Keyword match" />
              <div className="text-center sm:text-left">
                <p className="text-lg font-semibold text-zinc-900">
                  {result.matched.length} of {result.keywords.length} keywords found
                </p>
                <p className="mt-1 text-sm text-zinc-600">
                  Keywords marked <span className="font-semibold">Required</span> appear in the
                  posting&apos;s must-have lines and count double.
                </p>
              </div>
            </div>

            <section className="rounded-xl border border-zinc-200 bg-white p-4">
              <h3 className="text-sm font-semibold text-zinc-900">Missing from your resume</h3>
              {result.missing.length ? (
                <>
                  <p className="mt-1 rounded-md bg-amber-50 p-2 text-xs text-amber-800">
                    Only add a keyword if it&apos;s genuinely true for you — mention it in Skills or
                    in a bullet that shows where you used it. Listing skills you don&apos;t have
                    can cost you the job at interview.
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {result.missing.map((k) => (
                      <li
                        key={k.term}
                        className="rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs text-red-800"
                      >
                        {k.term}
                        {k.required ? <span className="ml-1 font-semibold">· Required</span> : null}
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="mt-1 text-sm text-emerald-700">Your resume covers every keyword we found.</p>
              )}
            </section>

            <section className="rounded-xl border border-zinc-200 bg-white p-4">
              <h3 className="text-sm font-semibold text-zinc-900">Already in your resume</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {result.matched.map((k) => (
                  <li
                    key={k.term}
                    className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs text-emerald-800"
                  >
                    ✓ {k.term}
                  </li>
                ))}
                {!result.matched.length ? <li className="text-sm text-zinc-500">None yet.</li> : null}
              </ul>
            </section>

            <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-4">
              <p className="text-sm font-semibold text-indigo-900">Tailor with AI (1 credit)</p>
              <p className="mt-1 text-sm text-indigo-900/80">
                The AI rewrites your summary, bullets and skill wording to emphasise the overlap
                with this job. It won&apos;t invent employers, dates, metrics or skills — and you
                approve every change before it&apos;s applied.
              </p>
              <button
                type="button"
                onClick={tailor}
                className="mt-3 rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Tailor my resume to this job
              </button>
            </div>
          </div>
        )
      ) : null}
    </div>
  );
}
