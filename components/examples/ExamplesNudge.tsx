import { BookOpen } from "lucide-react";
import { TrackedLink } from "@/components/site/TrackedLink";
import { FEATURED_PROFESSIONS } from "@/lib/content/featuredProfessions";

/**
 * A quiet "not sure what to write?" pointer to the resume examples, for pages
 * where someone is about to face a blank resume (templates, writing guides).
 * A link, not a pop-up, so people who'd rather write from scratch carry on.
 */
export function ExamplesNudge({ where, lead }: { where: string; lead?: string }) {
  return (
    <aside
      aria-label="Resume examples"
      className="flex flex-col gap-4 rounded-2xl border border-line bg-blush px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
    >
      <div className="flex gap-3">
        <BookOpen aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-accent-ink" strokeWidth={1.7} />
        <div>
          <p className="font-display text-base font-semibold text-ink">
            Not sure what to write? Start with an example from your profession.
          </p>
          <p className="mt-1 text-sm leading-6 text-muted">
            {lead ??
              "A template gives you the design. An example gives you the words as well: a complete resume for your job that you personalise with your own details."}
          </p>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {FEATURED_PROFESSIONS.slice(0, 6).map((p) => (
              <li key={p.slug}>
                <TrackedLink
                  href={`/resume-examples/${p.slug}`}
                  event={{ name: "example_prompt", props: { action: "profession", example: p.slug, where } }}
                  className="inline-block rounded-full border border-line bg-surface px-3 py-1 text-xs text-ink transition-colors hover:border-plum"
                >
                  {p.label}
                </TrackedLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <TrackedLink
        href="/resume-examples"
        event={{ name: "example_prompt", props: { action: "browse", where } }}
        className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-plum bg-surface px-4 py-2.5 font-display text-sm font-semibold text-accent-ink transition-colors hover:bg-hover"
      >
        Browse resume examples
      </TrackedLink>
    </aside>
  );
}
