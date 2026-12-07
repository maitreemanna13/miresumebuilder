"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { BookOpen, X } from "lucide-react";
import { useResumeStore } from "@/store/resumeStore";
import { resumeHasContent } from "@/lib/exampleDraft";
import { FEATURED_PROFESSIONS } from "@/lib/content/featuredProfessions";
import { track } from "@/lib/analytics";

const DISMISS_KEY = "miresume:example-prompt-dismissed";
const SHOWN = FEATURED_PROFESSIONS.slice(0, 8);

const noSubscribe = () => () => {};
function storedDismissal(): boolean {
  try {
    return localStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * In an empty editor, offers a resume example as a starting point instead of
 * a blank page. Inline and dismissible, so people who prefer to write from
 * scratch just carry on; once dismissed it stays away on this browser.
 */
export function ExampleStartPrompt() {
  const empty = useResumeStore((s) => s.hasHydrated && !resumeHasContent(s.resume) && !s.exampleOrigin);
  // Hidden on the server; read from this browser's storage on the client.
  const dismissedBefore = useSyncExternalStore(noSubscribe, storedDismissal, () => true);
  const [dismissedNow, setDismissed] = useState(false);
  const dismissed = dismissedBefore || dismissedNow;

  if (!empty || dismissed) return null;

  function dismiss() {
    setDismissed(true);
    track("example_prompt", { action: "dismiss", where: "editor" });
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Private mode: it just shows again next time.
    }
  }

  return (
    <aside aria-label="Start from an example" className="relative shrink-0 border-b border-line bg-blush px-5 py-4">
      <button
        type="button"
        onClick={dismiss}
        aria-label="Hide this and start from scratch"
        className="absolute right-3 top-3 rounded-md p-1 text-muted hover:bg-surface hover:text-ink"
      >
        <X aria-hidden className="h-4 w-4" />
      </button>
      <p className="flex items-center gap-2 pr-8 font-display text-sm font-semibold text-ink">
        <BookOpen aria-hidden className="h-4 w-4 shrink-0 text-accent-ink" />
        Not sure what to write?
      </p>
      <p className="mt-1 text-xs leading-5 text-muted">
        Start with an example from your profession: a complete resume you edit with your own details. Free, and no AI
        needed.
      </p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {SHOWN.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/resume-examples/${p.slug}`}
              onClick={() => track("example_prompt", { action: "profession", example: p.slug, where: "editor" })}
              className="inline-block rounded-full border border-line bg-surface px-2.5 py-1 text-xs text-ink transition-colors hover:border-plum"
            >
              {p.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
        <Link
          href="/resume-examples"
          onClick={() => track("example_prompt", { action: "browse", where: "editor" })}
          className="font-display text-xs font-semibold text-accent-ink hover:underline"
        >
          Find a resume for my profession →
        </Link>
        <button type="button" onClick={dismiss} className="text-xs text-muted hover:text-ink hover:underline">
          I&apos;ll start from scratch
        </button>
      </div>
    </aside>
  );
}
