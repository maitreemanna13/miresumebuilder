import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { TEMPLATE_NAMES } from "@/templates/names";
import { TEMPLATE_COLLECTIONS, isAtsSafe } from "@/templates/catalog";
import { TemplateGallery, TemplateGalleryFallback } from "./TemplateGallery";
import { ExamplesNudge } from "@/components/examples/ExamplesNudge";

const COUNT = Object.keys(TEMPLATE_NAMES).length;
const ATS_SAFE = Object.keys(TEMPLATE_NAMES).filter(isAtsSafe).length;

export const metadata: Metadata = pageMetadata({
  title: `${COUNT} Resume Templates — ATS-Friendly, Professional`,
  description: `Browse ${COUNT} resume templates: classic, modern, executive, minimalist, fresher and ${ATS_SAFE} single-column ATS-friendly designs. Preview any template with sample content, then fill it in online.`,
  path: "/resume-templates",
});

const CHOOSING = [
  {
    title: "Applying through job portals",
    text: `Pick one of the ${ATS_SAFE} templates marked ATS-safe. They use a single column and no photo, which applicant tracking systems read most reliably.`,
  },
  {
    title: "Sending your resume to a person",
    text: "Two-column and creative layouts fit more on a page and stand out when a recruiter or hiring manager reads the PDF directly, for example after a referral.",
  },
  {
    title: "Senior and traditional roles",
    text: "Finance, law, government and senior leadership readers tend to prefer understated serif layouts with one accent colour.",
  },
  {
    title: "Changing your mind later",
    text: "Your content is kept separately from the design, so you can switch templates at any point without retyping anything.",
  },
];

export default function ResumeTemplatesPage() {
  return (
    <div className="flex min-h-full flex-col bg-page">
      <SiteHeader />
      <main id="main" className="mx-auto flex w-full max-w-7xl flex-col px-4 pb-14 pt-8 sm:px-6 lg:px-8">
        <Breadcrumbs crumbs={[{ name: "Resume templates", path: "/resume-templates" }]} />
        <h1 className="mt-6 text-[2rem] font-semibold tracking-tight text-ink sm:text-[2.5rem]">
          Find a style that&apos;s uniquely yours.
        </h1>
        <p className="mt-3 max-w-2xl text-base text-muted sm:text-lg">
          {COUNT} resume templates, from your first job to your next leadership role. Previews use your
          own details, and you can change templates any time.
        </p>

        <Suspense fallback={<TemplateGalleryFallback />}>
          <TemplateGallery />
        </Suspense>

        <div className="mt-14">
          <ExamplesNudge where="templates" />
        </div>

        <section aria-labelledby="choosing" className="mt-20 border-t border-line pt-12">
          <h2 id="choosing" className="text-2xl font-semibold tracking-tight text-ink">
            How to choose a resume template
          </h2>
          <div className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {CHOOSING.map((c) => (
              <div key={c.title}>
                <h3 className="font-display text-base font-semibold text-ink">{c.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted">{c.text}</p>
              </div>
            ))}
          </div>
          <h2 className="mt-12 font-display text-sm font-semibold uppercase tracking-[0.14em] text-muted">Collections</h2>
          <ul className="mt-4 grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {TEMPLATE_COLLECTIONS.map((c) => (
              <li key={c.id} className="text-sm leading-6 text-muted">
                <Link href={`/resume-templates?collection=${c.id}`} className="font-display font-semibold text-accent-ink hover:underline">
                  {c.label}
                </Link>{" "}
                — {c.description}
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
