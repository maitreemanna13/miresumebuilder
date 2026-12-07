"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import type { ExampleCategory, ExperienceLevel } from "@/lib/content/examples/types";
import { exampleImage } from "@/lib/content/exampleImages";
import { UseExampleButton } from "./UseExampleButton";
import { ExamplePreviewButton } from "./ExamplePreviewButton";
import { track } from "@/lib/analytics";

/** What a library card needs; the full examples stay on the server. */
export interface ExampleCard {
  slug: string;
  title: string;
  shortTitle: string;
  role: string;
  category: ExampleCategory;
  categoryLabel: string;
  level: ExperienceLevel;
  levelLabel: string;
  intro: string;
  /** Lower-case words to search in (role, keywords, skills, industry). */
  search: string;
  popular: boolean;
  added?: string;
  templateId: string;
  templateName: string;
}

type Option<T extends string> = { id: T; label: string };

/** Search words safe to count: letters only, no numbers or emails. */
function searchLabel(q: string): string {
  return q
    .toLowerCase()
    .replace(/[^a-z\s+#.-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .slice(0, 5)
    .join(" ")
    .slice(0, 40);
}

export function ExampleLibrary({
  cards,
  categories,
  levels,
}: {
  cards: ExampleCard[];
  categories: Option<ExampleCategory>[];
  levels: (Option<ExperienceLevel> & { hint: string })[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ExampleCategory | "">("");
  const [level, setLevel] = useState<ExperienceLevel | "">("");
  const searchId = useId();
  const searchRef = useRef<HTMLInputElement>(null);

  // ?q=nurse fills the search; ?find=1 (the homepage's "Find a resume for my
  // profession") puts the cursor in it.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (!q && !params.has("find")) return;
    const frame = requestAnimationFrame(() => {
      if (q) setQuery(q.slice(0, 60));
      searchRef.current?.focus({ preventScroll: true });
      searchRef.current?.scrollIntoView({ block: "center" });
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  const industryId = useId();

  const words = useMemo(() => query.toLowerCase().split(/\s+/).filter(Boolean), [query]);
  const filtering = words.length > 0 || category !== "" || level !== "";
  const results = useMemo(
    () =>
      cards.filter(
        (c) =>
          (!category || c.category === category) &&
          (!level || c.level === level) &&
          words.every((w) => c.search.includes(w))
      ),
    [cards, category, level, words]
  );

  // Count what people search for (debounced, letters only) and how many
  // examples matched, so missing professions show up in analytics.
  const lastSent = useRef("");
  useEffect(() => {
    const label = searchLabel(query);
    if (label.length < 2 || label === lastSent.current) return;
    const t = setTimeout(() => {
      lastSent.current = label;
      track("example_search", { q: label, results: results.length });
    }, 1200);
    return () => clearTimeout(t);
  }, [query, results.length]);

  const counts = useMemo(() => {
    const m = new Map<string, number>();
    for (const c of cards) m.set(c.category, (m.get(c.category) ?? 0) + 1);
    return m;
  }, [cards]);

  const groups = useMemo(() => {
    const recent = cards
      .filter((c) => c.added)
      .sort((a, b) => (b.added ?? "").localeCompare(a.added ?? ""))
      .slice(0, 6);
    return [
      { id: "popular", title: "Popular professions", cards: cards.filter((c) => c.popular) },
      { id: "freshers", title: "For freshers and graduates", cards: cards.filter((c) => c.level === "fresher") },
      { id: "recent", title: "Recently added", cards: recent },
      { id: "restart", title: "Career change and career restart", cards: cards.filter((c) => c.category === "career-change") },
      // Freshers and career changes already have their own groups above.
      ...categories
        .filter((cat) => cat.id !== "early-career" && cat.id !== "career-change")
        .map((cat) => ({ id: cat.id, title: cat.label, cards: cards.filter((c) => c.category === cat.id) })),
    ].filter((g) => g.cards.length);
  }, [cards, categories]);

  function clear() {
    setQuery("");
    setCategory("");
    setLevel("");
  }

  return (
    <div>
      <div className="z-10 -mx-4 border-b border-line bg-page/95 px-4 py-4 backdrop-blur sm:-mx-6 sm:px-6 lg:sticky lg:top-[65px]">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
          <div className="flex-1">
            <label htmlFor={searchId} className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              Search professions
            </label>
            <div className="relative mt-1.5">
              <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                id={searchId}
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type your job, e.g. civil engineer, nurse, accountant, fresher"
                autoComplete="off"
                className="w-full rounded-lg border border-line bg-surface py-2.5 pl-9 pr-3 text-sm text-ink placeholder:text-muted focus:border-plum focus:outline-none focus:ring-1 focus:ring-plum"
              />
            </div>
          </div>
          <div className="lg:w-64">
            <label htmlFor={industryId} className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              Industry
            </label>
            <select
              id={industryId}
              value={category}
              onChange={(e) => {
                const v = e.target.value as ExampleCategory | "";
                setCategory(v);
                if (v) track("example_filter", { industry: v });
              }}
              className="mt-1.5 w-full rounded-lg border border-line bg-surface px-3 py-2.5 text-sm text-ink focus:border-plum focus:outline-none focus:ring-1 focus:ring-plum"
            >
              <option value="">All industries</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label} ({counts.get(c.id) ?? 0})
                </option>
              ))}
            </select>
          </div>
        </div>
        <div role="group" aria-label="Experience level" className="mt-3 flex flex-wrap items-center gap-2">
          {[{ id: "" as const, label: "All levels", hint: "" }, ...levels].map((l) => (
            <button
              key={l.id || "all"}
              type="button"
              aria-pressed={level === l.id}
              onClick={() => {
                setLevel(l.id);
                if (l.id) track("example_filter", { level: l.id });
              }}
              className={`rounded-full border px-3.5 py-1.5 font-display text-sm transition-colors ${
                level === l.id ? "border-plum bg-plum text-on-plum" : "border-line bg-surface text-ink hover:bg-hover"
              }`}
            >
              {l.label}
              {l.hint ? <span className={`ml-1 text-xs ${level === l.id ? "text-on-plum/80" : "text-muted"}`}>{l.hint}</span> : null}
            </button>
          ))}
          {filtering ? (
            <button type="button" onClick={clear} className="ml-1 inline-flex items-center gap-1 font-display text-sm font-medium text-accent-ink hover:underline">
              <X aria-hidden className="h-3.5 w-3.5" /> Clear
            </button>
          ) : null}
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {filtering ? `${results.length} resume examples match` : ""}
      </p>

      {filtering ? (
        <section aria-labelledby="results-title" className="py-10">
          <h2 id="results-title" className="text-2xl font-semibold tracking-tight text-ink">
            {results.length} {results.length === 1 ? "example" : "examples"}
          </h2>
          {results.length ? (
            <CardGrid cards={results} />
          ) : (
            <div className="mt-6 rounded-xl border border-dashed border-line p-8 text-center">
              <p className="font-display font-semibold text-ink">No example for that yet</p>
              <p className="mt-2 text-sm text-muted">
                Try a broader word (for example &ldquo;engineer&rdquo; or &ldquo;sales&rdquo;), or start from a template and
                write your own.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={clear} className="font-display text-sm font-semibold text-accent-ink hover:underline">
                  Show all examples
                </button>
                <Link href="/resume-templates" className="font-display text-sm font-semibold text-accent-ink hover:underline">
                  Browse templates
                </Link>
              </div>
            </div>
          )}
        </section>
      ) : (
        <>
          <nav aria-label="Jump to a group" className="-mx-4 pt-8 sm:mx-0">
            {/* One scrolling row on phones; wraps on wider screens. */}
            <ul className="flex gap-2 overflow-x-auto px-4 pb-2 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
              {groups.map((g) => (
                <li key={g.id} className="shrink-0">
                  <a
                    href={`#${g.id}`}
                    className="inline-block whitespace-nowrap rounded-md border border-line bg-surface px-3 py-1.5 font-display text-sm text-ink transition-colors hover:bg-hover"
                  >
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {groups.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-20 border-t lg:scroll-mt-52 border-line py-12 first-of-type:border-t-0">
              <h2 id={`${g.id}-title`} className="text-2xl font-semibold tracking-tight text-ink">
                {g.title}
              </h2>
              <CardGrid cards={g.cards} />
            </section>
          ))}
        </>
      )}
    </div>
  );
}

function CardGrid({ cards }: { cards: ExampleCard[] }) {
  return (
    <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => (
        <li key={c.slug} className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-plum">
          <Link href={`/resume-examples/${c.slug}`} className="group block" tabIndex={-1} aria-hidden>
            <div className="h-52 overflow-hidden border-b border-line bg-[#fff]">
              {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized static WebP */}
              <img
                src={exampleImage(c.slug, 400)}
                width={400}
                height={518}
                loading="lazy"
                decoding="async"
                alt=""
                className="w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
          </Link>
          <div className="flex flex-1 flex-col p-4">
            <p className="font-display text-xs text-muted">
              {c.categoryLabel} · <span className="font-semibold text-accent-ink">{c.levelLabel}</span>
            </p>
            <h3 className="mt-1 font-display text-base font-semibold text-ink">
              <Link href={`/resume-examples/${c.slug}`} className="hover:underline">
                {c.title}
              </Link>
            </h3>
            <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-muted">{c.intro}</p>
            <div className="mt-auto flex gap-2 pt-4">
              <ExamplePreviewButton slug={c.slug} title={c.title} templateName={c.templateName} variant="compact" source="library" />
              <UseExampleButton slug={c.slug} title={c.title} templateId={c.templateId} variant="compact" source="library" />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
