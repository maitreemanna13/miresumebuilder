import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { TrackedLink } from "@/components/site/TrackedLink";
import { UseExampleButton } from "@/components/examples/UseExampleButton";
import { ExamplePreviewButton } from "@/components/examples/ExamplePreviewButton";
import { EXAMPLE_CATEGORIES, RESUME_EXAMPLES, exampleTemplateId, getResumeExample } from "@/lib/content/resumeExamples";
import { FEATURED_PROFESSIONS, HOME_PREVIEW_SLUGS } from "@/lib/content/featuredProfessions";
import { exampleImage, exampleImageSrcSet } from "@/lib/content/exampleImages";
import { TEMPLATE_NAMES } from "@/templates/names";

const EXAMPLE_COUNT = RESUME_EXAMPLES.length;
// Industries that have at least one example, counted from the catalogue.
const INDUSTRY_COUNT = EXAMPLE_CATEGORIES.filter(
  (c) => c.id !== "early-career" && c.id !== "career-change" && RESUME_EXAMPLES.some((e) => e.category === c.id)
).length;

const PREVIEWS = HOME_PREVIEW_SLUGS.flatMap((slug) => {
  const e = getResumeExample(slug);
  return e ? [e] : [];
});
const PROFESSIONS = FEATURED_PROFESSIONS.filter((p) => getResumeExample(p.slug));

/**
 * Homepage feature section: resume examples for every profession, for people
 * who don't know what to write or how to prompt an AI. Counts come from the
 * example catalogue; previews are the real template renders.
 */
export function ProfessionSection() {
  return (
    <section className="relative border-b border-line bg-hero py-20 lg:py-24" aria-labelledby="professions">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-accent-ink">
              {EXAMPLE_COUNT} resume examples · {INDUSTRY_COUNT} industries
            </p>
            <h2
              id="professions"
              className="mt-4 font-serif text-[2rem] font-medium leading-[1.12] tracking-[-0.01em] text-ink sm:text-[2.6rem]"
            >
              Your profession. Your experience. <em className="text-accent-ink">Your resume, made easy.</em>
            </h2>
            <p className="mt-5 text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Not sure what to write in your resume? Start with a professionally written example tailored to your
              career. Simply personalise it with your own details and make it yours.
            </p>
            <p className="mt-4 text-sm leading-6 text-muted">
              No AI knowledge needed, no prompts to write, and opening an example is free.
            </p>

            <h3 className="mt-8 font-display text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              Popular professions
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {PROFESSIONS.map((p) => (
                <li key={p.slug}>
                  <TrackedLink
                    href={`/resume-examples/${p.slug}`}
                    event={{ name: "home_example_click", props: { example: p.slug, kind: "chip" } }}
                    className="inline-block rounded-full border border-line bg-surface px-3.5 py-1.5 font-display text-sm text-ink transition-colors hover:border-plum hover:bg-hover"
                  >
                    {p.label}
                  </TrackedLink>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <TrackedLink
                href="/resume-examples?find=1"
                event={{ name: "cta_click", props: { cta: "home_find_profession" } }}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-plum px-6 py-3.5 font-display text-sm font-semibold text-on-plum shadow-sm transition-colors hover:bg-plum-hover"
              >
                <Search aria-hidden className="h-4 w-4" /> Find a Resume for My Profession
              </TrackedLink>
              <TrackedLink
                href="/resume-examples"
                event={{ name: "cta_click", props: { cta: "home_explore_examples" } }}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-surface px-6 py-3.5 font-display text-sm font-semibold text-ink transition-colors hover:bg-hover"
              >
                Explore All Resume Examples <ArrowRight aria-hidden className="h-4 w-4" />
              </TrackedLink>
            </div>
          </div>

          <ul className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2" aria-label="Featured resume examples">
            {PREVIEWS.map((e, i) => {
              const templateId = exampleTemplateId(e);
              return (
                <li
                  key={e.slug}
                  className={`group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition duration-300 hover:-translate-y-1 hover:border-plum hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
                    i % 2 === 1 ? "min-[480px]:translate-y-6 min-[480px]:hover:translate-y-5" : ""
                  }`}
                >
                  <TrackedLink
                    href={`/resume-examples/${e.slug}`}
                    event={{ name: "home_example_click", props: { example: e.slug, kind: "preview" } }}
                    tabIndex={-1}
                    aria-hidden
                    className="block h-56 overflow-hidden border-b border-line bg-[#fff] sm:h-60"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized static WebP */}
                    <img
                      src={exampleImage(e.slug, 400)}
                      srcSet={exampleImageSrcSet(e.slug)}
                      sizes="(min-width: 1024px) 22rem, (min-width: 480px) 45vw, 92vw"
                      width={400}
                      height={518}
                      loading="lazy"
                      decoding="async"
                      alt=""
                      className="w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </TrackedLink>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-display text-base font-semibold text-ink">
                      <Link href={`/resume-examples/${e.slug}`} className="hover:underline">
                        {e.shortTitle[0].toUpperCase() + e.shortTitle.slice(1)}
                      </Link>
                    </h3>
                    <div className="mt-auto flex gap-2 pt-3">
                      <ExamplePreviewButton
                        slug={e.slug}
                        title={e.title}
                        templateName={TEMPLATE_NAMES[templateId] ?? templateId}
                        variant="compact"
                        source="home"
                      />
                      <UseExampleButton slug={e.slug} title={e.title} templateId={templateId} variant="compact" source="home" />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
