"use client";

import { useState } from "react";
import { IntentLink } from "@/components/site/IntentLink";
import { useSearchParams, useRouter } from "next/navigation";
import { useResumeStore } from "@/store/resumeStore";
import { AtsReportView } from "@/components/ats/AtsReportView";
import { JobMatchView } from "@/components/ats/JobMatchView";
import { UploadModal } from "@/components/upload/UploadModal";
import { SAMPLE_RESUME } from "@/lib/sampleResume";
import type { Resume } from "@/lib/schema/resume";

type Tab = "ats" | "job";

function isEmptyResume(r: Resume): boolean {
  return !r.contact.fullName.trim() && r.experience.length === 0 && r.education.length === 0;
}

/** `jobOnly` is the keyword checker page: the job match without the tab switch. */
export function ResumeCheckerClient({ jobOnly = false }: { jobOnly?: boolean }) {
  const params = useSearchParams();
  return <Checker jobOnly={jobOnly} tab={jobOnly || params.get("tab") === "job" ? "job" : "ats"} />;
}

/**
 * Server-rendered stand-in while the query string is read on the client, with
 * the default tab, so the HTML already has the page's shape and nothing below
 * it moves when the real one mounts.
 */
export function ResumeCheckerFallback({ jobOnly = false }: { jobOnly?: boolean }) {
  return <Checker jobOnly={jobOnly} tab={jobOnly ? "job" : "ats"} />;
}

function Checker({ jobOnly, tab }: { jobOnly: boolean; tab: Tab }) {
  const router = useRouter();
  const hasHydrated = useResumeStore((s) => s.hasHydrated);
  const resume = useResumeStore((s) => s.resume);
  const replaceResume = useResumeStore((s) => s.replaceResume);
  const [showUpload, setShowUpload] = useState(false);

  // Until the saved resume is read from this browser, hold the space of the
  // "add your resume" box (what a first visit shows) without showing it.
  const empty = !hasHydrated || isEmptyResume(resume);

  return (
    <div className="flex flex-col gap-6">
      {jobOnly ? null : (
      <div role="tablist" aria-label="Checker mode" className="flex gap-1 self-center rounded-lg bg-zinc-100 p-1">
        {(
          [
            ["ats", "ATS readiness check"],
            ["job", "Match to a job"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            role="tab"
            type="button"
            aria-selected={tab === id}
            onClick={() => router.replace(id === "job" ? "/ats-resume-checker?tab=job" : "/ats-resume-checker", { scroll: false })}
            className={`rounded-md px-4 py-2 text-sm font-medium ${
              tab === id ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      )}

      {empty ? (
        <div
          aria-hidden={!hasHydrated || undefined}
          inert={!hasHydrated || undefined}
          className={`mx-auto flex max-w-xl flex-col items-center gap-4 rounded-xl border border-dashed border-zinc-300 bg-white p-8 text-center ${hasHydrated ? "" : "invisible"}`}
        >
          <p className="text-base font-semibold text-zinc-900">First, add your resume</p>
          <p className="text-sm text-zinc-600">
            Upload your current PDF or Word resume (uses 2 free AI credits to read it), or build one
            in the editor. Everything stays saved in this browser.
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={() => setShowUpload(true)}
              className="rounded-md bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Upload my resume
            </button>
            <IntentLink
              href="/build"
              className="rounded-md border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-700 hover:border-indigo-400"
            >
              Build one now
            </IntentLink>
          </div>
          <button
            type="button"
            onClick={() => replaceResume(SAMPLE_RESUME)}
            className="text-xs text-zinc-500 underline hover:text-zinc-700"
          >
            Or try it with a sample resume
          </button>
        </div>
      ) : (
        <>
          <p className="text-center text-sm text-zinc-600">
            Checking the resume saved in this browser
            {resume.contact.fullName ? (
              <>
                {" "}
                for <span className="font-medium text-zinc-900">{resume.contact.fullName}</span>
              </>
            ) : null}
            .{" "}
            <button type="button" onClick={() => setShowUpload(true)} className="text-indigo-600 underline">
              Check a different file
            </button>
          </p>
          {jobOnly ? <JobMatchView /> : <div role="tabpanel">{tab === "ats" ? <AtsReportView /> : <JobMatchView />}</div>}
        </>
      )}

      {showUpload ? (
        <UploadModal
          onExtracted={(r) => {
            replaceResume(r);
            setShowUpload(false);
          }}
          onClose={() => setShowUpload(false)}
        />
      ) : null}
    </div>
  );
}
