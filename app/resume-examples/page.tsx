import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { RESUME_EXAMPLES } from "@/lib/content/resumeExamples";

export const metadata: Metadata = pageMetadata({
  title: "Resume Examples by Job & Industry",
  description:
    "Free, ATS-friendly resume examples for software engineers, data analysts, freshers, nurses, teachers, sales, marketing, accountants and more — with tips and keywords.",
  path: "/resume-examples",
});

export default function ResumeExamplesIndex() {
  return (
    <div className="flex min-h-full flex-col bg-white">
      <SiteHeader />
      <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">Resume examples</h1>
        <p className="mt-3 max-w-2xl text-lg text-zinc-600">
          Real-world structure, achievement-focused bullets and the keywords recruiters search for —
          by role. Open one, then start your own resume from it in a click.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {RESUME_EXAMPLES.map((e) => (
            <li key={e.slug}>
              <Link
                href={`/resume-examples/${e.slug}`}
                className="flex h-full flex-col rounded-xl border border-zinc-200 p-5 transition-colors hover:border-indigo-300"
              >
                <span className="text-base font-semibold text-zinc-900">{e.title}</span>
                <span className="mt-2 line-clamp-3 text-sm text-zinc-600">{e.intro}</span>
                <span className="mt-3 text-sm font-semibold text-indigo-600">See example →</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </div>
  );
}
