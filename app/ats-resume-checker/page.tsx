import type { Metadata } from "next";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Suspense } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ResumeCheckerClient } from "./ResumeCheckerClient";

export const metadata: Metadata = pageMetadata({
  title: "Free ATS Resume Checker & Job Keyword Match",
  description:
    "Check your resume's ATS readiness for free with clear, explainable fixes, then match it against any job description to see which keywords you're missing.",
  path: "/ats-resume-checker",
});

const FAQ = [
  {
    q: "What is an ATS?",
    a: "An Applicant Tracking System is software employers use to collect and search applications. It reads the text of your resume, so layout, section headings, dates and keywords all affect whether a recruiter finds you.",
  },
  {
    q: "Is the score a guarantee?",
    a: "No. Every employer configures their ATS differently. The score measures the things that commonly cause problems — missing contact details, multi-column layouts, missing dates, vague bullets — and explains each one so you can decide.",
  },
  {
    q: "Is my resume uploaded?",
    a: "The ATS check and keyword match run entirely in your browser. Only uploading a PDF/Word file, or asking the AI to rewrite text, sends content to our server and our AI provider to process — it isn't stored there.",
  },
];

export default function ResumeCheckerPage() {
  return (
    <div className="flex min-h-full flex-col bg-zinc-50">
      <SiteHeader />
      <JsonLd data={faqJsonLd(FAQ)} />
      <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6">
        <Breadcrumbs crumbs={[{ name: "ATS resume checker", path: "/ats-resume-checker" }]} />
        <div className="mx-auto mb-8 mt-6 max-w-2xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Free ATS resume checker
          </h1>
          <p className="mt-3 text-zinc-600">
            See exactly what could stop your resume being read — with a reason and a fix for every
            issue. Then paste a job post to see which keywords you&apos;re missing.
          </p>
        </div>
        <Suspense fallback={<p className="text-center text-sm text-zinc-500">Loading…</p>}>
          <ResumeCheckerClient />
        </Suspense>

        <section className="mx-auto mt-16 max-w-3xl" aria-labelledby="faq">
          <h2 id="faq" className="text-xl font-semibold text-zinc-900">
            Questions
          </h2>
          <dl className="mt-4 space-y-4">
            {FAQ.map((f) => (
              <div key={f.q} className="rounded-lg border border-zinc-200 bg-white p-4">
                <dt className="font-medium text-zinc-900">{f.q}</dt>
                <dd className="mt-1 text-sm text-zinc-600">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
