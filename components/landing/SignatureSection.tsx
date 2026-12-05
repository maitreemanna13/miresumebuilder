import { ArrowRight, Check } from "lucide-react";
import { TrackedLink } from "@/components/site/TrackedLink";
import { TEMPLATE_NAMES } from "@/templates/names";
import { isAtsSafe } from "@/templates/catalog";
import { SignatureCarousel } from "./SignatureCarousel";

const TEMPLATE_COUNT = Object.keys(TEMPLATE_NAMES).length;
const ATS_SAFE_COUNT = Object.keys(TEMPLATE_NAMES).filter(isAtsSafe).length;

/** Homepage "Signature Collection": editorial copy beside a carousel of curated templates. */
export function SignatureSection() {
  const highlights = [
    `${TEMPLATE_COUNT} professional resume templates`,
    "Fully customisable sections and colours",
    `${ATS_SAFE_COUNT} ATS-friendly options`,
    "Free resume downloads",
  ];
  return (
    <section className="border-y border-line bg-surface-2 py-20 lg:py-28" aria-labelledby="templates">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 lg:px-8">
        <div>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent-ink">
            The Signature Collection
          </p>
          <h2 id="templates" className="mt-5 font-serif text-[2.25rem] leading-[1.12] tracking-tight text-ink sm:text-[3rem]">
            Your career deserves an <em className="text-accent-ink">exceptional</em> first impression.
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-8 text-muted">
            Discover beautifully crafted resume designs that bring your experience, personality and ambition to life.
          </p>
          <ul className="mt-8 space-y-3">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-3 text-[0.9375rem] text-ink">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-blush">
                  <Check aria-hidden className="h-3.5 w-3.5 text-accent-ink" />
                </span>
                {h}
              </li>
            ))}
          </ul>
          <TrackedLink
            href="/resume-templates"
            event={{ name: "cta_click", props: { cta: "showcase_explore" } }}
            className="mt-10 inline-flex items-center gap-2 rounded-lg bg-plum px-6 py-3.5 font-display text-sm font-semibold text-on-plum shadow-sm transition-colors hover:bg-plum-hover"
          >
            Explore the Collection <ArrowRight aria-hidden className="h-4 w-4" />
          </TrackedLink>
          <p className="mt-6 font-serif text-lg italic text-muted">Your experience. Your style. Your next chapter.</p>
        </div>
        <SignatureCarousel />
      </div>
    </section>
  );
}
