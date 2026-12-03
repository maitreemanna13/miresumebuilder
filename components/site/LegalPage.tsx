import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { LEGAL_LAST_UPDATED } from "@/lib/site";

export function LegalPage({
  title,
  intro,
  children,
  showUpdated = true,
}: {
  title: string;
  intro?: ReactNode;
  children: ReactNode;
  /** Legal documents show a "last updated" date; About/FAQ don't need one. */
  showUpdated?: boolean;
}) {
  return (
    <div className="flex min-h-full flex-col bg-page">
      <SiteHeader />
      <main id="main" className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6">
        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">{title}</h1>
        {showUpdated ? <p className="mt-2 text-sm text-zinc-500">Last updated: {LEGAL_LAST_UPDATED}</p> : null}
        {intro ? <div className="mt-6 text-base leading-7 text-zinc-700">{intro}</div> : null}
        <div className="legal mt-8 space-y-8 text-[15px] leading-7 text-zinc-700 [&_a]:text-accent-ink [&_a]:underline [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-zinc-900 [&_li]:mt-1 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-6">
          {children}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
