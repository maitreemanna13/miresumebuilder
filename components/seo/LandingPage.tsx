import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { TrackedLink } from "@/components/site/TrackedLink";
import { Breadcrumbs } from "./Breadcrumbs";
import { JsonLd } from "./JsonLd";
import { faqJsonLd } from "@/lib/seo";
import { BRAND_LINE } from "@/lib/site";
import type { LandingPageContent, LandingSection } from "@/lib/content/landingPages";
import { getResumeExample } from "@/lib/content/resumeExamples";
import { TEMPLATE_NAMES } from "@/templates/names";
import { LAYOUT_LABELS, getTemplateMeta, isAtsSafe } from "@/templates/catalog";

export const PRIMARY_BTN =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-plum px-6 py-3.5 font-display text-sm font-semibold text-on-plum shadow-sm transition-colors hover:bg-plum-hover";
export const SECONDARY_BTN =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-surface px-6 py-3.5 font-display text-sm font-semibold text-ink transition-colors hover:bg-hover";

function Section({ section }: { section: LandingSection }) {
  return (
    <section className="border-t border-line py-12 first:border-t-0 sm:py-14">
      <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">{section.heading}</h2>
      {section.paragraphs?.map((p) => (
        <p key={p} className="mt-4 max-w-3xl text-base leading-7 text-muted">
          {p}
        </p>
      ))}
      {section.steps ? (
        <ol className="mt-6 grid gap-4 sm:grid-cols-2">
          {section.steps.map((s, i) => (
            <li key={s.title} className="flex gap-4 rounded-xl border border-line bg-surface p-5">
              <span
                aria-hidden
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blush font-display text-sm font-semibold text-accent-ink"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="font-display text-base font-semibold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      ) : null}
      {section.points ? (
        <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {section.points.map((p) => (
            <div key={p.title}>
              <h3 className="font-display text-base font-semibold text-ink">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-muted">{p.text}</p>
            </div>
          ))}
        </div>
      ) : null}
      {section.checklist ? (
        <ul className="mt-6 max-w-3xl space-y-3">
          {section.checklist.map((c) => (
            <li key={c} className="flex gap-3 text-base leading-7 text-ink">
              <Check aria-hidden className="mt-1.5 h-4 w-4 shrink-0 text-accent-ink" />
              {c}
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

function TemplatePicks({ templates }: { templates: NonNullable<LandingPageContent["templates"]> }) {
  return (
    <section className="border-t border-line py-12 sm:py-14" aria-labelledby="template-picks">
      <h2 id="template-picks" className="text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">
        {templates.heading}
      </h2>
      <p className="mt-3 max-w-3xl text-base leading-7 text-muted">{templates.intro}</p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {templates.ids.map((id) => (
          <li key={id}>
            <Link
              href={`/resume-templates?preview=${id}`}
              className="flex h-full flex-col rounded-xl border border-line bg-surface p-4 transition-colors hover:border-plum"
            >
              <span className="font-display text-base font-semibold text-ink">{TEMPLATE_NAMES[id] ?? id}</span>
              <span className="mt-1 text-sm text-muted">{LAYOUT_LABELS[getTemplateMeta(id).layout]}</span>
              <span className="mt-3 flex items-center justify-between text-sm">
                {isAtsSafe(id) ? (
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">ATS-safe</span>
                ) : (
                  <span />
                )}
                <span className="font-medium text-accent-ink">Preview →</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link href={`/resume-templates?collection=${templates.collection}`} className="mt-5 inline-block font-display text-sm font-semibold text-accent-ink hover:underline">
        See all templates in this collection →
      </Link>
    </section>
  );
}

export function LandingPage({ content, children }: { content: LandingPageContent; children?: ReactNode }) {
  const examples = (content.examples ?? []).map(getResumeExample).filter((e) => e !== undefined);
  const pageId = content.path.slice(1);

  return (
    <div className="flex min-h-full flex-col bg-page">
      <JsonLd data={faqJsonLd(content.faqs)} />
      <SiteHeader />
      <main id="main" className="flex-1">
        <div className="bg-hero">
          <div className="mx-auto w-full max-w-5xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16">
            <Breadcrumbs crumbs={[{ name: content.breadcrumb, path: content.path }]} />
            <p className="mt-8 font-display text-xs font-semibold uppercase tracking-[0.14em] text-accent-ink">{content.eyebrow}</p>
            <h1 className="mt-3 max-w-3xl text-[2rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2.75rem]">
              {content.h1}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{content.lead}</p>
            {children ? null : (
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <TrackedLink
                  href={content.primaryCta.href}
                  event={{ name: "cta_click", props: { cta: `${pageId}_primary` } }}
                  className={PRIMARY_BTN}
                >
                  {content.primaryCta.label} <ArrowRight aria-hidden className="h-4 w-4" />
                </TrackedLink>
                {content.secondaryCta ? (
                  <TrackedLink
                    href={content.secondaryCta.href}
                    event={{ name: "cta_click", props: { cta: `${pageId}_secondary` } }}
                    className={SECONDARY_BTN}
                  >
                    {content.secondaryCta.label}
                  </TrackedLink>
                ) : null}
              </div>
            )}
          </div>
        </div>

        {children ? <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">{children}</div> : null}

        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
          {content.sections.map((s) => (
            <Section key={s.heading} section={s} />
          ))}

          {content.templates ? <TemplatePicks templates={content.templates} /> : null}

          {examples.length ? (
            <section className="border-t border-line py-12 sm:py-14" aria-labelledby="examples">
              <h2 id="examples" className="text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">
                Resume examples
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {examples.map((e) => (
                  <li key={e.slug}>
                    <Link
                      href={`/resume-examples/${e.slug}`}
                      className="flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3 text-ink transition-colors hover:border-plum"
                    >
                      <span className="font-display text-sm font-semibold">{e.title}</span>
                      <ArrowRight aria-hidden className="h-4 w-4 text-muted" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="border-t border-line py-12 sm:py-14" aria-labelledby="faq">
            <h2 id="faq" className="text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">
              Questions
            </h2>
            <dl className="mt-6 divide-y divide-line border-y border-line">
              {content.faqs.map((f) => (
                <div key={f.q} className="py-5">
                  <dt className="font-display text-base font-semibold text-ink">{f.q}</dt>
                  <dd className="mt-2 max-w-3xl text-base leading-7 text-muted">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <nav aria-labelledby="related" className="border-t border-line py-12">
            <h2 id="related" className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-muted">
              Related
            </h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {content.related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="font-display text-sm font-semibold text-accent-ink hover:underline">
                    {r.label} →
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {children ? null : (
          <div className="bg-plum">
            <div className="mx-auto flex w-full max-w-5xl flex-col items-start gap-5 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="font-serif text-2xl italic text-on-plum">{BRAND_LINE}</p>
              <TrackedLink
                href={content.primaryCta.href}
                event={{ name: "cta_click", props: { cta: `${pageId}_footer` } }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#fff] px-6 py-3.5 font-display text-sm font-semibold text-[#702d55] hover:bg-[#fbeff3]"
              >
                {content.primaryCta.label} <ArrowRight aria-hidden className="h-4 w-4" />
              </TrackedLink>
            </div>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
