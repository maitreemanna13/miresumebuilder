import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { GUIDES, readingMinutes } from "@/lib/content/guides";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Career Guides — Resume Writing Advice",
  description:
    "Practical resume guides: ATS-friendly formatting, professional summaries, quantifying achievements, career gaps, tailoring to a job and resumes for freshers and senior managers.",
  path: "/career-guides",
});

const ITEM_LIST = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: GUIDES.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/career-guides/${g.slug}`), name: g.title })),
};

export default function CareerGuidesIndex() {
  return (
    <div className="flex min-h-full flex-col bg-page">
      <JsonLd data={ITEM_LIST} />
      <SiteHeader />
      <main id="main" className="flex-1">
        <div className="bg-hero">
          <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-8 sm:px-6">
            <Breadcrumbs crumbs={[{ name: "Career guides", path: "/career-guides" }]} />
            <h1 className="mt-8 max-w-3xl text-[2rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2.75rem]">
              Career guides
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
              Clear, practical advice for writing a resume that gets read — from your first application to your
              next leadership role. No myths, no invented statistics.
            </p>
          </div>
        </div>
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GUIDES.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/career-guides/${g.slug}`}
                  className="group flex h-full flex-col rounded-xl border border-line bg-surface p-5 transition-colors hover:border-plum"
                >
                  <span className="font-display text-base font-semibold leading-snug text-ink">{g.title}</span>
                  <span className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{g.description}</span>
                  <span className="mt-auto flex items-center justify-between pt-4 text-sm">
                    <span className="flex items-center gap-1.5 text-muted">
                      <Clock aria-hidden className="h-3.5 w-3.5" /> {readingMinutes(g)} min read
                    </span>
                    <span className="flex items-center gap-1 font-display font-semibold text-accent-ink">
                      Read <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
