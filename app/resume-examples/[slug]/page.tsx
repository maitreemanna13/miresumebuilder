import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, X } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { UseExampleButton } from "@/components/examples/UseExampleButton";
import { ExamplePreviewButton } from "@/components/examples/ExamplePreviewButton";
import { ExampleViewTracker } from "@/components/examples/ExampleViewTracker";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import {
  EXAMPLE_CATEGORIES,
  RESUME_EXAMPLES,
  exampleTemplateId,
  exampleToResume,
  getResumeExample,
  type ResumeExample,
} from "@/lib/content/resumeExamples";
import { EXPERIENCE_LEVELS, type ExampleRole } from "@/lib/content/examples/types";
import { TEMPLATE_NAMES } from "@/templates/names";
import { LAYOUT_LABELS, getTemplateMeta, isAtsSafe } from "@/templates/catalog";
import { pageMetadata } from "@/lib/seo";
import { GUIDES_FOR_CATEGORY, getGuide } from "@/lib/content/guides";
import { BRAND_LINE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return RESUME_EXAMPLES.map((e) => ({ slug: e.slug }));
}

// Search titles for examples people look up by "format" or "sample" rather
// than "example". The page heading and URL stay the same.
const SEO_TITLES: Record<string, string> = {
  "civil-engineer": "Civil Engineer Resume Format and Sample (ATS-Friendly)",
  "mechanical-engineer": "Mechanical Engineer Resume Sample and Format",
  "electrical-engineer": "Electrical Engineer Resume Example and Format",
  teacher: "Teacher Resume Format and Example (Ready to Edit)",
  accountant: "Accountant Resume Sample and Format (Ready to Edit)",
  nurse: "Nursing Resume Format and Sample for Staff Nurses",
  fresher: "Fresher Resume Examples and Format (Ready to Edit)",
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const example = getResumeExample(slug);
  if (!example) return {};
  return pageMetadata({
    // The suffix only when the full title stays near Google's ~60-character display.
    title: SEO_TITLES[example.slug] ?? (example.title.length <= 34 ? `${example.title} (ATS-Friendly)` : example.title),
    description: example.metaDescription,
    path: `/resume-examples/${example.slug}`,
    type: "article",
  });
}

// Help pages that suit each kind of example; all real routes.
const MORE_HELP: Partial<Record<ResumeExample["category"], { href: string; label: string }[]>> = {
  software: [
    { href: "/professional-resume-builder", label: "Professional resume builder" },
    { href: "/resume-keyword-checker", label: "Resume keyword checker" },
  ],
  data: [
    { href: "/professional-resume-builder", label: "Professional resume builder" },
    { href: "/resume-keyword-checker", label: "Resume keyword checker" },
  ],
  business: [
    { href: "/executive-resume-builder", label: "Executive resume builder" },
    { href: "/resume-keyword-checker", label: "Resume keyword checker" },
  ],
  "early-career": [
    { href: "/resume-for-freshers", label: "How to write a fresher resume" },
    { href: "/ats-resume-checker", label: "ATS resume checker" },
  ],
  "career-change": [
    { href: "/professional-resume-builder", label: "Professional resume builder" },
    { href: "/resume-keyword-checker", label: "Resume keyword checker" },
  ],
};
const DEFAULT_HELP = [
  { href: "/professional-resume-builder", label: "Professional resume builder" },
  { href: "/ats-resume-checker", label: "ATS resume checker" },
];

function moreHelp(e: ResumeExample) {
  if (e.level === "fresher") return MORE_HELP["early-career"]!;
  if (e.level === "manager") return MORE_HELP.business!;
  return MORE_HELP[e.category] ?? DEFAULT_HELP;
}

const LENGTH_BY_LEVEL: Record<ResumeExample["level"], string> = {
  fresher: "One page. Lead with education, projects and internships, and keep every line relevant to the job you want.",
  experienced: "One page is usually enough up to about five years of experience; two pages are fine beyond that if every line earns its place.",
  senior: "Two pages is normal. Give your last ten years the detail and shorten older roles to a line or two each.",
  manager: "Two pages. Lead with the size of what you run — team, budget, sites — and the results, and keep hands-on detail for recent roles.",
};

/** The page's FAQ: the example's own questions, then three built from its content. */
function faqFor(e: ResumeExample, topic: string) {
  const skills = e.skills.slice(0, 3).map((g) => `${g.label.toLowerCase()} (${g.items.slice(0, 3).join(", ")})`);
  return [
    ...(e.faq ?? []),
    {
      q: `What skills should I put on a ${topic} resume?`,
      a: `Group them so a recruiter can scan them: for example ${skills.join("; ")}. List only skills you can show in your experience or projects, and use the exact names from the job post.`,
    },
    { q: `How long should a ${topic} resume be?`, a: LENGTH_BY_LEVEL[e.level] },
    {
      q: `Can I use this ${topic} resume example as my own?`,
      a: "Use it as a starting point. \"Use this example\" opens it in the editor as a draft you can change completely — switch templates, add or remove sections, and replace the fictional name, employers and figures with your own. The editor marks any sample text you haven't replaced yet. Opening an example is free and uses no AI credits.",
    },
  ].slice(0, 6);
}

// How the role reads mid-sentence ("your ___ resume"): keeps acronyms such
// as AWS, MBA and HR, and replaces titles that don't read as a noun.
const TOPIC_OVERRIDES: Record<string, string> = { fresher: "fresher", "career-gap": "return-to-work" };
function topicOf(e: ResumeExample): string {
  const t = TOPIC_OVERRIDES[e.slug] ?? e.shortTitle;
  return /^[A-Z][a-z]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t;
}

const H2 = "text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]";
const SECTION = "border-t border-line py-12 sm:py-14";

/** The sample resume is a document, so it keeps paper colours in both themes. */
function PaperRole({ r }: { r: ExampleRole }) {
  return (
    <div className="mt-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <p className="text-[13px] font-semibold text-[#2a1a24]">
          {r.role} · {r.company}
        </p>
        <p className="text-[11px] text-[#6e5864]">
          {r.start} – {r.end ?? "Present"}
        </p>
      </div>
      <p className="text-[11px] italic text-[#6e5864]">{r.location}</p>
      <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[12px] leading-5 text-[#3d2c36]">
        {r.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
    </div>
  );
}

function PaperHeading({ children }: { children: string }) {
  return (
    <h3 className="mt-5 border-b border-[#ead9df] pb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#702d55]">
      {children}
    </h3>
  );
}

function SampleResume({ example }: { example: ResumeExample }) {
  return (
    <article
      aria-label={`Sample ${example.role} resume`}
      className="rounded-xl border border-line bg-[#fff] p-6 shadow-sm sm:p-8"
    >
      <p className="font-serif text-2xl text-[#2a1a24]">{example.sampleName}</p>
      <p className="mt-0.5 text-[13px] text-[#6e5864]">
        {example.role} · {example.experience.location === "Remote" ? "Remote" : example.experience.location}
      </p>

      <PaperHeading>Summary</PaperHeading>
      <p className="mt-2 text-[12px] leading-5 text-[#3d2c36]">{example.summary}</p>

      <PaperHeading>Experience</PaperHeading>
      <PaperRole r={example.experience} />
      {example.previousExperience ? <PaperRole r={example.previousExperience} /> : null}

      {example.projects?.length ? (
        <>
          <PaperHeading>Projects</PaperHeading>
          {example.projects.map((p) => (
            <div key={p.name} className="mt-2">
              <p className="text-[13px] font-semibold text-[#2a1a24]">{p.name}</p>
              <ul className="mt-1 list-disc space-y-1 pl-4 text-[12px] leading-5 text-[#3d2c36]">
                {p.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </>
      ) : null}

      <PaperHeading>Skills</PaperHeading>
      <dl className="mt-2 space-y-1 text-[12px] leading-5">
        {example.skills.map((s) => (
          <div key={s.label} className="flex flex-wrap gap-x-1.5">
            <dt className="font-semibold text-[#2a1a24]">{s.label}:</dt>
            <dd className="text-[#3d2c36]">{s.items.join(", ")}</dd>
          </div>
        ))}
      </dl>

      <PaperHeading>Education</PaperHeading>
      <p className="mt-2 text-[12px] text-[#3d2c36]">
        {example.education.degree}, {example.education.field} — {example.education.institution}, {example.education.end}
      </p>
      {example.education.detail ? <p className="mt-0.5 text-[12px] text-[#3d2c36]">{example.education.detail}</p> : null}

      {example.certifications?.length ? (
        <>
          <PaperHeading>Certifications</PaperHeading>
          <ul className="mt-2 space-y-0.5 text-[12px] text-[#3d2c36]">
            {example.certifications.map((c) => (
              <li key={c.name}>
                {c.name} — {c.issuer}, {c.year}
              </li>
            ))}
          </ul>
        </>
      ) : null}

      {example.training?.length ? (
        <>
          <PaperHeading>Training</PaperHeading>
          <ul className="mt-2 space-y-0.5 text-[12px] text-[#3d2c36]">
            {example.training.map((t) => (
              <li key={t.name}>
                {t.name} — {t.issuer}, {t.year}
              </li>
            ))}
          </ul>
        </>
      ) : null}

      {example.awards?.length ? (
        <>
          <PaperHeading>Awards</PaperHeading>
          <ul className="mt-2 space-y-1 text-[12px] text-[#3d2c36]">
            {example.awards.map((a) => (
              <li key={a.name}>
                <span className="font-semibold text-[#2a1a24]">{a.name}</span> — {a.issuer}, {a.year}
                {a.description ? <span className="block">{a.description}</span> : null}
              </li>
            ))}
          </ul>
        </>
      ) : null}

      <p className="mt-6 border-t border-[#ead9df] pt-3 text-[11px] leading-4 text-[#8a7682]">
        Illustrative example. The person, employers and figures are fictional — replace them with your
        own real experience.
      </p>
    </article>
  );
}

export default async function ResumeExamplePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const example = getResumeExample(slug);
  if (!example) notFound();

  const related = example.related.map(getResumeExample).filter((e) => e !== undefined);
  const category = EXAMPLE_CATEGORIES.find((c) => c.id === example.category);
  const topic = topicOf(example);
  const guides = (GUIDES_FOR_CATEGORY[example.category] ?? []).map(getGuide).filter((g) => g !== undefined);
  const level = EXPERIENCE_LEVELS.find((l) => l.id === example.level);
  const templateName = TEMPLATE_NAMES[exampleTemplateId(example)] ?? exampleTemplateId(example);
  const faq = faqFor(example, topic);
  // Other career stages of the same kind of work, for the level section.
  const otherLevels = RESUME_EXAMPLES.filter(
    (e) => e.slug !== example.slug && e.category === example.category && e.level !== example.level
  ).slice(0, 4);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div className="flex min-h-full flex-col bg-page">
      <JsonLd data={faqJsonLd} />
      <ExampleViewTracker slug={example.slug} category={example.category} level={example.level} />
      <SiteHeader />
      <main id="main" className="flex-1">
        <div className="bg-hero">
          <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-8 sm:px-6">
            <Breadcrumbs
              crumbs={[
                { name: "Resume examples", path: "/resume-examples" },
                { name: example.shortTitle, path: `/resume-examples/${example.slug}` },
              ]}
            />
            {category ? (
              <p className="mt-8 font-display text-xs font-semibold uppercase tracking-[0.14em] text-accent-ink">
                {category.label}
                {level ? <span className="text-muted"> · {level.label} ({level.hint})</span> : null}
              </p>
            ) : null}
            <h1 className="mt-3 max-w-3xl text-[2rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2.75rem]">
              {example.title}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">{example.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <UseExampleButton
                slug={example.slug}
                title={example.title}
                draft={exampleToResume(example)}
                templateId={exampleTemplateId(example)}
              />
              <ExamplePreviewButton slug={example.slug} title={example.title} templateName={templateName} />
            </div>
            <p className="mt-4 max-w-2xl text-sm text-muted">
              Opens as an editable draft in the {templateName} template. Free, no AI credits used. The name, employers
              and figures are fictional; the editor marks them until you replace them.{" "}
              <Link href="/ats-resume-checker" className="font-medium text-accent-ink hover:underline">
                Have a resume already? Check it instead.
              </Link>
            </p>
          </div>
        </div>

        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 py-12 lg:grid-cols-[3fr_2fr]">
            <SampleResume example={example} />

            <aside className="flex flex-col gap-10">
              <section aria-labelledby="keywords">
                <h2 id="keywords" className="font-display text-lg font-semibold text-ink">
                  Keywords recruiters search for
                </h2>
                <p className="mt-1 text-sm text-muted">Use the ones that genuinely apply to you.</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {example.keywords.map((k) => (
                    <li key={k} className="rounded-full border border-line bg-surface px-3 py-1 text-xs text-ink">
                      {k}
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="templates">
                <h2 id="templates" className="font-display text-lg font-semibold text-ink">
                  Recommended templates
                </h2>
                <ul className="mt-3 space-y-2">
                  {example.templates.map((id) => (
                    <li key={id}>
                      <Link
                        href={`/resume-templates?preview=${id}`}
                        className="flex items-center justify-between rounded-lg border border-line bg-surface px-3 py-2.5 text-sm transition-colors hover:border-plum"
                      >
                        <span>
                          <span className="font-medium text-ink">{TEMPLATE_NAMES[id] ?? id}</span>
                          <span className="ml-2 text-xs text-muted">{LAYOUT_LABELS[getTemplateMeta(id).layout]}</span>
                        </span>
                        {isAtsSafe(id) ? (
                          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">ATS-safe</span>
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="tips">
                <h2 id="tips" className="font-display text-lg font-semibold text-ink">
                  Quick tips
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {example.tips.map((t) => (
                    <li key={t} className="flex gap-2.5 text-sm leading-6 text-ink">
                      <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-accent-ink" />
                      {t}
                    </li>
                  ))}
                </ul>
              </section>
            </aside>
          </div>

          <section className={SECTION} aria-labelledby="guidance">
            <h2 id="guidance" className={H2}>
              Writing your {topic} resume
            </h2>
            <div className="mt-6 grid gap-x-10 gap-y-7 md:grid-cols-3">
              {example.guidance.map((g) => (
                <div key={g.heading}>
                  <h3 className="font-display text-base font-semibold text-ink">{g.heading}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{g.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className={SECTION} aria-labelledby="summaries">
            <h2 id="summaries" className={H2}>
              Professional summary examples
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {example.summaryExamples.map((s) => (
                <figure key={s.label} className="rounded-xl border border-line bg-surface p-5">
                  <figcaption className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-accent-ink">{s.label}</figcaption>
                  <blockquote className="mt-2 text-sm leading-6 text-ink">{s.text}</blockquote>
                </figure>
              ))}
            </div>
          </section>

          <section className={SECTION} aria-labelledby="bullets">
            <h2 id="bullets" className={H2}>
              Experience bullet examples
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-muted">
              Weak bullets describe a duty. Strong ones say what you did, how much, and what changed. The figures here
              are illustrative — use your own, or describe the outcome without a number.
            </p>
            <ul className="mt-6 space-y-3">
              {example.bulletExamples.map((b) => (
                <li key={b.after} className="grid overflow-hidden rounded-xl border border-line sm:grid-cols-2">
                  <p className="flex gap-2.5 bg-surface-2 p-4 text-sm leading-6 text-muted">
                    <X aria-hidden className="mt-1 h-4 w-4 shrink-0" />
                    <span>
                      <span className="sr-only">Weak: </span>
                      {b.before}
                    </span>
                  </p>
                  <p className="flex gap-2.5 bg-blush p-4 text-sm leading-6 text-ink">
                    <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-accent-ink" />
                    <span>
                      <span className="sr-only">Strong: </span>
                      {b.after}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className={SECTION} aria-labelledby="mistakes">
            <h2 id="mistakes" className={H2}>
              Common {topic} resume mistakes
            </h2>
            <ul className="mt-6 grid max-w-4xl gap-x-10 gap-y-3 md:grid-cols-2">
              {example.mistakes.map((m) => (
                <li key={m} className="flex gap-3 text-base leading-7 text-ink">
                  <X aria-hidden className="mt-1.5 h-4 w-4 shrink-0 text-accent-ink" />
                  {m}
                </li>
              ))}
            </ul>
          </section>

          {example.levelAdvice?.length || otherLevels.length ? (
            <section className={SECTION} aria-labelledby="levels">
              <h2 id="levels" className={H2}>
                Your {topic} resume at each career stage
              </h2>
              {example.levelAdvice?.length ? (
                <dl className="mt-6 grid gap-4 md:grid-cols-2">
                  {example.levelAdvice.map((l) => {
                    const meta = EXPERIENCE_LEVELS.find((x) => x.id === l.level);
                    return (
                      <div key={l.level} className={`rounded-xl border p-5 ${l.level === example.level ? "border-plum bg-blush" : "border-line bg-surface"}`}>
                        <dt className="font-display text-sm font-semibold text-ink">
                          {meta?.label} <span className="font-normal text-muted">({meta?.hint})</span>
                          {l.level === example.level ? <span className="ml-2 text-xs font-medium text-accent-ink">This example</span> : null}
                        </dt>
                        <dd className="mt-2 text-sm leading-6 text-muted">{l.text}</dd>
                      </div>
                    );
                  })}
                </dl>
              ) : null}
              {otherLevels.length ? (
                <p className="mt-6 text-sm text-muted">
                  Other {category?.label.toLowerCase()} examples at a different stage:{" "}
                  {otherLevels.map((o, i) => (
                    <span key={o.slug}>
                      {i ? ", " : ""}
                      <Link href={`/resume-examples/${o.slug}`} className="font-medium text-accent-ink hover:underline">
                        {o.shortTitle}
                      </Link>{" "}
                      ({EXPERIENCE_LEVELS.find((x) => x.id === o.level)?.label.toLowerCase()})
                    </span>
                  ))}
                </p>
              ) : null}
            </section>
          ) : null}

          <section className={SECTION} aria-labelledby="faq">
            <h2 id="faq" className={H2}>
              {example.shortTitle} resume FAQ
            </h2>
            <div className="mt-6 max-w-3xl divide-y divide-line border-y border-line">
              {faq.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="cursor-pointer list-none font-display font-medium text-ink marker:hidden">
                    <span className="flex items-center justify-between gap-4">
                      {f.q}
                      <span aria-hidden className="text-xl leading-none text-muted transition-transform group-open:rotate-45">+</span>
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-6 text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className={SECTION} aria-labelledby="related">
            <h2 id="related" className={H2}>
              Related resume examples
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/resume-examples/${r.slug}`}
                    className="flex h-full items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-3 transition-colors hover:border-plum"
                  >
                    <span className="font-display text-sm font-semibold text-ink">{r.title}</span>
                    <ArrowRight aria-hidden className="h-4 w-4 shrink-0 text-muted" />
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="mt-10 font-display text-sm font-semibold uppercase tracking-[0.14em] text-muted">More help</h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {[
                ...guides.map((g) => ({ href: `/career-guides/${g.slug}`, label: g.title })),
                ...moreHelp(example),
                { href: "/resume-examples", label: "All resume examples" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="font-display text-sm font-semibold text-accent-ink hover:underline">
                    {l.label} →
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="bg-plum">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-5 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <p className="font-serif text-2xl italic text-on-plum">{BRAND_LINE}</p>
              <p className="mt-1 text-sm text-on-plum/80">Start from this {topic} example and make it yours.</p>
            </div>
            <Link
              href="/resume-templates"
              className="inline-flex items-center gap-2 rounded-lg bg-[#fff] px-6 py-3.5 font-display text-sm font-semibold text-[#702d55] hover:bg-[#fbeff3]"
            >
              Create my resume <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
