import { ExamplesNudge } from "@/components/examples/ExamplesNudge";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Clock, Lightbulb, X } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { TrackedLink } from "@/components/site/TrackedLink";
import { GUIDES, getGuide, readingMinutes, sectionId, type GuideBlock } from "@/lib/content/guides";
import { getResumeExample } from "@/lib/content/resumeExamples";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { BRAND_LINE, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return pageMetadata({
    title: guide.metaTitle ?? guide.title,
    description: guide.description,
    path: `/career-guides/${guide.slug}`,
    type: "article",
  });
}

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

function Block({ block }: { block: GuideBlock }) {
  switch (block.type) {
    case "p":
      return <p className="mt-4 text-[1.0625rem] leading-8 text-ink/90">{block.text}</p>;
    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return (
        <Tag className={`mt-4 space-y-2.5 pl-6 text-[1.0625rem] leading-8 text-ink/90 ${block.ordered ? "list-decimal" : "list-disc"} marker:text-accent-ink`}>
          {block.items.map((i) => (
            <li key={i} className="pl-1">
              {i}
            </li>
          ))}
        </Tag>
      );
    }
    case "example":
      return (
        <figure className="mt-6 overflow-hidden rounded-xl border border-line">
          {block.label ? (
            <figcaption className="border-b border-line bg-surface px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-accent-ink">
              {block.label}
            </figcaption>
          ) : null}
          <div className="grid sm:grid-cols-2">
            <p className="flex gap-2.5 bg-surface-2 p-4 text-sm leading-6 text-muted">
              <X aria-hidden className="mt-1 h-4 w-4 shrink-0" />
              <span>
                <span className="sr-only">Before: </span>
                {block.before}
              </span>
            </p>
            <p className="flex gap-2.5 bg-blush p-4 text-sm leading-6 text-ink">
              <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-accent-ink" />
              <span>
                <span className="sr-only">After: </span>
                {block.after}
              </span>
            </p>
          </div>
        </figure>
      );
    case "tip":
      return (
        <aside className="mt-6 flex gap-3 rounded-xl bg-blush px-5 py-4 text-[0.9375rem] leading-7 text-ink">
          <Lightbulb aria-hidden className="mt-1 h-4 w-4 shrink-0 text-accent-ink" />
          <p>
            <span className="font-semibold">Tip: </span>
            {block.text}
          </p>
        </aside>
      );
  }
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const relatedGuides = guide.relatedGuides.map(getGuide).filter((g) => g !== undefined);
  const relatedExamples = guide.relatedExamples.map(getResumeExample).filter((e) => e !== undefined);
  const url = absoluteUrl(`/career-guides/${guide.slug}`);

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.published,
    dateModified: guide.updated,
    mainEntityOfPage: url,
    url,
    image: absoluteUrl("/opengraph-image"),
    inLanguage: "en-IN",
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };

  return (
    <div className="flex min-h-full flex-col bg-page">
      <JsonLd data={article} />
      <SiteHeader />
      <main id="main" className="flex-1">
        <div className="bg-hero">
          <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-8 sm:px-6">
            <Breadcrumbs
              crumbs={[
                { name: "Career guides", path: "/career-guides" },
                { name: guide.title, path: `/career-guides/${guide.slug}` },
              ]}
            />
            <h1 className="mt-8 max-w-3xl text-[2rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2.75rem]">
              {guide.title}
            </h1>
            <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
              <span className="flex items-center gap-1.5">
                <Clock aria-hidden className="h-3.5 w-3.5" /> {readingMinutes(guide)} min read
              </span>
              <span>
                Updated <time dateTime={guide.updated}>{formatDate(guide.updated)}</time>
              </span>
              <span>By the {SITE_NAME} team</span>
            </p>
          </div>
        </div>

        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_260px]">
          <article className="min-w-0 max-w-3xl">
            <p className="text-xl leading-9 text-ink">{guide.intro}</p>

            <section aria-labelledby="takeaways" className="mt-8 rounded-xl border border-line bg-surface p-6">
              <h2 id="takeaways" className="font-display text-base font-semibold text-ink">
                Key takeaways
              </h2>
              <ul className="mt-3 space-y-2.5">
                {guide.takeaways.map((t) => (
                  <li key={t} className="flex gap-3 text-[0.9375rem] leading-7 text-ink">
                    <Check aria-hidden className="mt-1.5 h-4 w-4 shrink-0 text-accent-ink" />
                    {t}
                  </li>
                ))}
              </ul>
            </section>

            {guide.sections.map((s) => (
              <section key={s.heading} aria-labelledby={sectionId(s.heading)} className="mt-12">
                <h2 id={sectionId(s.heading)} className="scroll-mt-20 text-2xl font-semibold tracking-tight text-ink">
                  {s.heading}
                </h2>
                {s.blocks.map((b, i) => (
                  <Block key={i} block={b} />
                ))}
              </section>
            ))}

            <div className="mt-14">
              <ExamplesNudge
                where={`guide_${guide.slug}`}
                lead="Put this advice into practice faster: open a complete resume written for your profession and replace the sample details with your own."
              />
            </div>

            <div className="mt-8 flex flex-col items-start gap-4 rounded-2xl bg-plum p-7 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-serif text-xl italic text-on-plum">{BRAND_LINE}</p>
              <TrackedLink
                href={guide.cta.href}
                prefetchOnIntent={guide.cta.href.startsWith("/build")}
                event={{ name: "cta_click", props: { cta: `guide_${guide.slug}` } }}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#fff] px-5 py-3 font-display text-sm font-semibold text-[#702d55] hover:bg-[#fbeff3]"
              >
                {guide.cta.label} <ArrowRight aria-hidden className="h-4 w-4" />
              </TrackedLink>
            </div>
          </article>

          <aside className="flex flex-col gap-10 lg:sticky lg:top-20 lg:self-start">
            <nav aria-labelledby="contents">
              <h2 id="contents" className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                In this guide
              </h2>
              <ol className="mt-3 space-y-2 border-l border-line">
                {guide.sections.map((s) => (
                  <li key={s.heading}>
                    <a href={`#${sectionId(s.heading)}`} className="-ml-px block border-l border-transparent pl-4 text-sm leading-6 text-muted hover:border-plum hover:text-ink">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            {relatedExamples.length ? (
              <nav aria-labelledby="examples">
                <h2 id="examples" className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  Resume examples
                </h2>
                <ul className="mt-3 space-y-2">
                  {relatedExamples.map((e) => (
                    <li key={e.slug}>
                      <Link href={`/resume-examples/${e.slug}`} className="text-sm font-medium text-accent-ink hover:underline">
                        {e.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}
          </aside>
        </div>

        <section aria-labelledby="more-guides" className="border-t border-line">
          <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
            <h2 id="more-guides" className="text-2xl font-semibold tracking-tight text-ink">
              Related guides
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {relatedGuides.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/career-guides/${g.slug}`}
                    className="flex h-full flex-col rounded-xl border border-line bg-surface p-5 transition-colors hover:border-plum"
                  >
                    <span className="font-display text-base font-semibold leading-snug text-ink">{g.title}</span>
                    <span className="mt-auto pt-3 text-sm text-muted">{readingMinutes(g)} min read</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
