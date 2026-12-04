import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { EXAMPLE_CATEGORIES, RESUME_EXAMPLES } from "@/lib/content/resumeExamples";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

const COUNT = RESUME_EXAMPLES.length;

export const metadata: Metadata = pageMetadata({
  title: "Resume Examples by Job and Career Stage",
  description: `${COUNT} original resume examples for software, data, finance, business, freshers, career changes and returners, each with summary and bullet examples.`,
  path: "/resume-examples",
});

const ITEM_LIST = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: RESUME_EXAMPLES.map((e, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: absoluteUrl(`/resume-examples/${e.slug}`),
    name: e.title,
  })),
};

export default function ResumeExamplesIndex() {
  const groups = EXAMPLE_CATEGORIES.map((c) => ({
    ...c,
    examples: RESUME_EXAMPLES.filter((e) => e.category === c.id),
  })).filter((g) => g.examples.length);

  return (
    <div className="flex min-h-full flex-col bg-page">
      <JsonLd data={ITEM_LIST} />
      <SiteHeader />
      <main id="main" className="flex-1">
        <div className="bg-hero">
          <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-8 sm:px-6">
            <Breadcrumbs crumbs={[{ name: "Resume examples", path: "/resume-examples" }]} />
            <h1 className="mt-8 max-w-3xl text-[2rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2.75rem]">
              Resume examples for every stage of your career
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
              {COUNT} original examples, each with a full sample resume, advice for the role, summary and bullet
              examples and the mistakes to avoid. Open one, then start your own resume from it in a click.
            </p>
            <nav aria-label="Categories" className="mt-8">
              <ul className="flex flex-wrap gap-2">
                {groups.map((g) => (
                  <li key={g.id}>
                    <a
                      href={`#${g.id}`}
                      className="inline-block rounded-md border border-line bg-surface px-3.5 py-2 font-display text-sm font-medium text-ink transition-colors hover:bg-hover"
                    >
                      {g.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
          {groups.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-20 border-t border-line py-12 first:border-t-0">
              <h2 id={`${g.id}-title`} className="text-2xl font-semibold tracking-tight text-ink">
                {g.label}
              </h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {g.examples.map((e) => (
                  <li key={e.slug}>
                    <Link
                      href={`/resume-examples/${e.slug}`}
                      className="group flex h-full flex-col rounded-xl border border-line bg-surface p-5 transition-colors hover:border-plum"
                    >
                      <span className="font-display text-base font-semibold text-ink">{e.title}</span>
                      <span className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{e.intro}</span>
                      <span className="mt-auto flex items-center gap-1 pt-4 font-display text-sm font-semibold text-accent-ink">
                        See example <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <p className="border-t border-line pt-8 text-sm text-muted">
            Every person, employer and figure in these examples is fictional and illustrative. Use them for
            structure and wording, and fill in your own real experience.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
