import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ExampleLibrary } from "@/components/examples/ExampleLibrary";
import { EXAMPLE_CATEGORIES, RESUME_EXAMPLES } from "@/lib/content/resumeExamples";
import { EXPERIENCE_LEVELS } from "@/lib/content/examples/types";
import { EXAMPLE_CARDS } from "@/lib/content/exampleCards";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

const COUNT = RESUME_EXAMPLES.length;

export const metadata: Metadata = pageMetadata({
  title: "Resume Examples by Profession and Experience Level",
  description: `${COUNT} ready-to-edit resume examples and formats for engineers, teachers, nurses, accountants, sales, freshers and other IT and non-IT jobs. Personalise one in a click, no AI needed.`,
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
  // Only industries that have an example appear in the filter.
  const categories = EXAMPLE_CATEGORIES.filter((c) => RESUME_EXAMPLES.some((e) => e.category === c.id));

  return (
    <div className="flex min-h-full flex-col bg-page">
      <JsonLd data={ITEM_LIST} />
      <SiteHeader />
      <main id="main" className="flex-1">
        <div className="bg-hero">
          <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-8 sm:px-6">
            <Breadcrumbs crumbs={[{ name: "Resume examples", path: "/resume-examples" }]} />
            <h1 className="mt-8 max-w-3xl text-[2rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2.75rem]">
              Resume examples written for your profession
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
              {COUNT} ready-to-edit examples, from engineers and teachers to nurses, accountants and freshers. Preview
              one, then open it in the editor with a click: change the template, add or remove sections and make it
              yours. Free, and no AI needed.
            </p>
            <p className="mt-6 max-w-2xl rounded-xl border border-line bg-surface/80 px-5 py-4 font-serif text-lg italic leading-7 text-ink">
              You don&apos;t need to be a resume-writing expert. Choose an example that matches your profession and
              personalise it with your own experience.
            </p>
          </div>
        </div>

        <div className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
          <ExampleLibrary
            cards={EXAMPLE_CARDS}
            categories={categories.map((c) => ({ id: c.id, label: c.label }))}
            levels={EXPERIENCE_LEVELS.map((l) => ({ id: l.id, label: l.label, hint: l.hint }))}
          />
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
