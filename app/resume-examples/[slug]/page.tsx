import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { UseExampleButton } from "@/components/examples/UseExampleButton";
import { RESUME_EXAMPLES, getResumeExample } from "@/lib/content/resumeExamples";
import { TEMPLATE_NAMES } from "@/templates/names";
import { isAtsSafe } from "@/templates/catalog";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return RESUME_EXAMPLES.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const example = getResumeExample(slug);
  if (!example) return {};
  return {
    title: `${example.title} (ATS-Friendly, Free Template)`,
    description: example.metaDescription,
    alternates: { canonical: `/resume-examples/${example.slug}` },
    openGraph: { title: example.title, description: example.metaDescription, type: "article" },
  };
}

export default async function ResumeExamplePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const example = getResumeExample(slug);
  if (!example) notFound();

  const related = RESUME_EXAMPLES.filter((e) => e.slug !== example.slug).slice(0, 4);
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Resume examples", item: `${SITE_URL}/resume-examples` },
      { "@type": "ListItem", position: 2, name: example.title, item: `${SITE_URL}/resume-examples/${example.slug}` },
    ],
  };

  return (
    <div className="flex min-h-full flex-col bg-white">
      <script
        type="application/ld+json"
        // Static content from our own source file — not user input.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <SiteHeader />
      <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-sm text-zinc-500">
          <Link href="/resume-examples" className="hover:text-indigo-700">
            Resume examples
          </Link>{" "}
          / <span className="text-zinc-700">{example.shortTitle}</span>
        </nav>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">{example.title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-zinc-600">{example.intro}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <UseExampleButton slug={example.slug} templateId={example.templates[0]} />
          <Link href="/resume-checker" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">
            Already have a resume? Check it for free →
          </Link>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[3fr_2fr]">
          <article aria-label={`Example ${example.role} resume`} className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">Example resume</p>
            <h2 className="mt-2 text-xl font-semibold text-zinc-900">{example.role}</h2>

            <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-indigo-700">Summary</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-700">{example.summary}</p>

            <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-indigo-700">Experience</h3>
            <p className="mt-2 text-sm font-medium text-zinc-900">
              {example.experience.role} · {example.experience.company}
            </p>
            <p className="text-xs text-zinc-500">
              {example.experience.location} · {example.experience.start} – {example.experience.end ?? "Present"}
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6 text-zinc-700">
              {example.experience.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>

            <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-indigo-700">Skills</h3>
            <dl className="mt-2 space-y-1 text-sm">
              {example.skills.map((s) => (
                <div key={s.label} className="flex flex-wrap gap-x-2">
                  <dt className="font-medium text-zinc-900">{s.label}:</dt>
                  <dd className="text-zinc-700">{s.items.join(", ")}</dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-indigo-700">Education</h3>
            <p className="mt-2 text-sm text-zinc-700">
              {example.education.degree}, {example.education.field} — {example.education.institution},{" "}
              {example.education.end}
            </p>
            <p className="mt-6 text-xs text-zinc-400">
              Illustrative example — names, employers and figures are fictional. Replace them with your own
              real experience.
            </p>
          </article>

          <aside className="flex flex-col gap-8">
            <section>
              <h2 className="text-lg font-semibold text-zinc-900">Tips for a {example.shortTitle.toLowerCase()} resume</h2>
              <ul className="mt-3 space-y-3">
                {example.tips.map((t) => (
                  <li key={t} className="flex gap-2 text-sm leading-6 text-zinc-700">
                    <span aria-hidden className="mt-1 text-indigo-600">✓</span>
                    {t}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-zinc-900">Keywords recruiters search for</h2>
              <p className="mt-1 text-sm text-zinc-600">Include the ones that genuinely apply to you.</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {example.keywords.map((k) => (
                  <li key={k} className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-700">
                    {k}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-zinc-900">Recommended templates</h2>
              <ul className="mt-3 space-y-2">
                {example.templates.map((id) => (
                  <li key={id} className="flex items-center justify-between rounded-lg border border-zinc-200 px-3 py-2 text-sm">
                    <span className="font-medium text-zinc-800">{TEMPLATE_NAMES[id] ?? id}</span>
                    {isAtsSafe(id) ? <span className="text-xs font-semibold text-emerald-700">ATS-safe</span> : null}
                  </li>
                ))}
              </ul>
              <Link href="/choose-template" className="mt-3 inline-block text-sm font-semibold text-indigo-600 hover:text-indigo-700">
                Browse all templates →
              </Link>
            </section>
          </aside>
        </div>

        <section className="mt-16" aria-labelledby="related">
          <h2 id="related" className="text-lg font-semibold text-zinc-900">
            More resume examples
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/resume-examples/${r.slug}`}
                  className="block rounded-lg border border-zinc-200 p-4 text-sm font-medium text-zinc-800 hover:border-indigo-300 hover:text-indigo-700"
                >
                  {r.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
