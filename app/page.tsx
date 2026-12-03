import Link from "next/link";
import { HeroSlideshow } from "@/components/landing/HeroSlideshow";
import { HeroBackgroundIcons } from "@/components/landing/HeroBackgroundIcons";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { PricingGrid } from "@/components/billing/PricingGrid";
import { TrackedLink } from "@/components/site/TrackedLink";
import { TEMPLATE_NAMES } from "@/templates/names";
import { PROFESSION_LABELS, TEMPLATE_CATALOG, isAtsSafe, type Profession } from "@/templates/catalog";
import { ACCENT_COLORS } from "@/templates/shared/colorPalette";
import { RESUME_EXAMPLES } from "@/lib/content/resumeExamples";
import { FREE_DAILY_CREDITS } from "@/lib/billing/plans";
import { paymentsEnabled } from "@/lib/billing/razorpay";
import { SITE_NAME, SITE_URL } from "@/lib/site";

// Derived from the catalog (not hardcoded) so this copy can't go stale.
const TEMPLATE_COUNT = Object.keys(TEMPLATE_NAMES).length;
const ATS_SAFE_COUNT = Object.keys(TEMPLATE_NAMES).filter(isAtsSafe).length;
const COLOR_COUNT = ACCENT_COLORS.length;

const JOURNEYS = [
  {
    id: "create",
    title: "Create a new resume",
    body: "Pick a template and fill in simple forms with a live preview. Start from scratch or from an example for your role.",
    cta: "Start building",
    href: "/build",
    icon: "M12 4.5v15m7.5-7.5h-15",
  },
  {
    id: "upload",
    title: "Upload & improve",
    body: "Upload your PDF or Word resume. We read it into the editor so you can restyle and improve it instead of retyping.",
    cta: "Upload resume",
    href: "/upload",
    icon: "M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5",
  },
  {
    id: "check",
    title: "Check ATS compatibility",
    body: "Get a score with a clear reason and fix for every issue — layout, dates, missing details, weak bullets.",
    cta: "Check my resume",
    href: "/resume-checker",
    icon: "M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  },
  {
    id: "tailor",
    title: "Tailor to a job",
    body: "Paste a job description to see which keywords you're missing, then let AI rephrase your real experience to match.",
    cta: "Match to a job",
    href: "/resume-checker?tab=job",
    icon: "M15.75 15.75 21 21m-3-10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z",
  },
];

const PRIVACY_POINTS = [
  {
    title: "Stored on your device",
    body: "Your resume is saved in your own browser, not in our database. No account needed to start.",
  },
  {
    title: "Processed only when you ask",
    body: "Content leaves your device only to create a download, read an upload or run an AI request — and isn't stored.",
  },
  {
    title: "AI that won't invent things",
    body: "The assistant can't change employers, titles or dates, is told never to fabricate, and you approve every edit.",
  },
];

const FAQ = [
  {
    q: "Is it really free?",
    a: `Yes. Templates, editing, PDF/Word downloads and the ATS checker are free. You also get ${FREE_DAILY_CREDITS.signedIn} free AI credits a day when signed in. Paid credits are optional.`,
  },
  {
    q: "Are the templates ATS-friendly?",
    a: `All templates export real, selectable text. ${ATS_SAFE_COUNT} of them are single-column with no photo — marked "ATS-safe" — which is the most reliable choice for online job portals.`,
  },
  {
    q: "Will the AI make up experience?",
    a: "No. It only rewrites your summary, bullets and skill wording; it can't change employers, titles or dates. It's instructed not to invent facts, and every suggestion is shown to you before it's applied.",
  },
  {
    q: "Do I need an account?",
    a: "Not to build or check a resume. Signing in (Google or GitHub) is needed to download, and gives you more free AI credits.",
  },
];

const STRUCTURED_DATA = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: SITE_NAME,
    description:
      "Free AI resume builder and ATS checker. Professional templates, live preview, explainable ATS score and job keyword matching.",
    url: SITE_URL,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

function Icon({ d }: { d: string }) {
  return (
    <svg aria-hidden xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="h-5 w-5">
      <path strokeLinecap="round" strokeLinejoin="round" d={d} />
    </svg>
  );
}

export default function LandingPage() {
  const professionCounts = (Object.keys(PROFESSION_LABELS) as Profession[]).map((p) => ({
    id: p,
    label: PROFESSION_LABELS[p],
    count: Object.values(TEMPLATE_CATALOG).filter((m) => m.professions.includes(p)).length,
  }));

  return (
    <div className="flex flex-1 flex-col bg-white">
      <script
        type="application/ld+json"
        // Static, hardcoded JSON — not user input.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">
        Skip to content
      </a>
      <SiteHeader />

      <main id="main">
        {/* Hero */}
        <section className="relative isolate overflow-hidden">
          <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-white">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-violet-50" />
            <HeroBackgroundIcons />
          </div>
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 py-16 sm:py-24 lg:flex-row lg:justify-between">
            <div className="flex max-w-2xl flex-col items-center text-center lg:items-start lg:text-left">
              <p className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                Free resume builder · ATS checker · AI that doesn&apos;t make things up
              </p>
              <h1 className="mt-5 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
                A resume that gets past the filters — and impresses the human after them
              </h1>
              <p className="mt-5 text-lg leading-8 text-zinc-600">
                Choose from {TEMPLATE_COUNT} professional templates, check your ATS score with clear
                fixes, and tailor your real experience to each job. Free to build and download.
              </p>
              <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <TrackedLink
                  href="/build"
                  event={{ name: "cta_click", props: { cta: "hero_build" } }}
                  className="rounded-md bg-indigo-600 px-6 py-3 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
                >
                  Build my resume — free
                </TrackedLink>
                <TrackedLink
                  href="/resume-checker"
                  event={{ name: "cta_click", props: { cta: "hero_check" } }}
                  className="rounded-md border border-zinc-300 bg-white px-6 py-3 text-center text-sm font-semibold text-zinc-700 hover:border-indigo-400 hover:text-indigo-700"
                >
                  Check my resume&apos;s ATS score
                </TrackedLink>
              </div>
              <p className="mt-4 text-xs text-zinc-500">
                No sign-up to start · Saved in your browser · PDF &amp; Word export
              </p>
            </div>
            <HeroSlideshow />
          </div>
        </section>

        {/* Four journeys */}
        <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20" aria-labelledby="journeys">
          <h2 id="journeys" className="text-center text-2xl font-semibold text-zinc-900 sm:text-3xl">
            Where are you starting from?
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEYS.map((j) => (
              <div key={j.id} className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                  <Icon d={j.icon} />
                </span>
                <h3 className="mt-4 text-base font-semibold text-zinc-900">{j.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-zinc-600">{j.body}</p>
                <TrackedLink
                  href={j.href}
                  event={{ name: "journey_start", props: { journey: j.id } }}
                  className="mt-5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  {j.cta} →
                </TrackedLink>
              </div>
            ))}
          </div>
        </section>

        {/* Templates */}
        <section className="bg-gradient-to-b from-indigo-50 to-white py-16 sm:py-20" aria-labelledby="templates">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 id="templates" className="text-2xl font-semibold text-zinc-900 sm:text-3xl">
                {TEMPLATE_COUNT} templates, organised for your field
              </h2>
              <p className="mt-3 text-zinc-600">
                Filter by profession, experience level and layout. {ATS_SAFE_COUNT} are marked
                ATS-safe for online applications, and {COLOR_COUNT} accent colours let you make any
                design your own.
              </p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {professionCounts.map((p) => (
                <Link
                  key={p.id}
                  href="/choose-template"
                  className="rounded-xl border border-indigo-100 bg-white p-5 transition-colors hover:border-indigo-300"
                >
                  <p className="text-sm font-semibold text-zinc-900">{p.label}</p>
                  <p className="mt-1 text-sm text-zinc-500">{p.count} templates</p>
                </Link>
              ))}
            </div>
            <div className="mt-8 text-center">
              <TrackedLink
                href="/choose-template"
                event={{ name: "cta_click", props: { cta: "browse_templates" } }}
                className="inline-block rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 ring-1 ring-indigo-200 hover:ring-indigo-400"
              >
                Browse all templates
              </TrackedLink>
            </div>
          </div>
        </section>

        {/* ATS explainer */}
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 sm:py-20 lg:grid-cols-2" aria-labelledby="ats">
          <div>
            <h2 id="ats" className="text-2xl font-semibold text-zinc-900 sm:text-3xl">
              An ATS score you can actually act on
            </h2>
            <p className="mt-3 text-zinc-600">
              Most checkers give you a number. We show every check, why it matters, and exactly how
              to fix it — and it runs on your device, so it&apos;s instant and unlimited.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-zinc-700">
              {[
                "Layout, contact details, dates and section structure",
                "Weak bullet openers, missing numbers, clichés and length",
                "Keyword match against any job description, with required skills flagged",
                "Missing keywords marked “add only if true” — never keyword-stuffing",
              ].map((t) => (
                <li key={t} className="flex gap-2">
                  <span aria-hidden className="text-indigo-600">✓</span>
                  {t}
                </li>
              ))}
            </ul>
            <TrackedLink
              href="/resume-checker"
              event={{ name: "cta_click", props: { cta: "ats_section" } }}
              className="mt-6 inline-block rounded-md bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Run a free ATS check
            </TrackedLink>
          </div>
          <div aria-hidden className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-8 border-indigo-500 text-xl font-bold text-zinc-900">
                78
              </div>
              <div>
                <p className="font-semibold text-zinc-900">ATS readiness: Good</p>
                <p className="text-sm text-zinc-500">3 fixes would take this above 90</p>
              </div>
            </div>
            <ul className="mt-5 space-y-3 text-sm">
              <li className="flex gap-2"><span className="text-emerald-600">✓</span> Dates on every role</li>
              <li className="flex gap-2"><span className="text-amber-600">!</span> 2 bullets start with &quot;Responsible for&quot;</li>
              <li className="flex gap-2"><span className="text-amber-600">!</span> Only 1 in 5 bullets includes a number</li>
              <li className="flex gap-2"><span className="text-red-600">✕</span> Missing keyword: <b>SQL</b> (required)</li>
            </ul>
          </div>
        </section>

        {/* Pricing */}
        <section className="bg-zinc-50 py-16 sm:py-20" aria-labelledby="pricing">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 id="pricing" className="text-2xl font-semibold text-zinc-900 sm:text-3xl">
                Free to build. Pay only for extra AI help.
              </h2>
              <p className="mt-3 text-zinc-600">No subscriptions — nothing renews automatically.</p>
            </div>
            <div className="mt-10">
              <PricingGrid paymentsEnabled={paymentsEnabled()} />
            </div>
          </div>
        </section>

        {/* Privacy */}
        <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20" aria-labelledby="privacy">
          <h2 id="privacy" className="text-center text-2xl font-semibold text-zinc-900 sm:text-3xl">
            Your resume stays yours
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PRIVACY_POINTS.map((p) => (
              <div key={p.title} className="rounded-2xl border border-zinc-200 p-6">
                <h3 className="text-base font-semibold text-zinc-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">{p.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm">
            <Link href="/privacy" className="font-semibold text-indigo-600 hover:text-indigo-700">
              Read our privacy policy →
            </Link>
          </p>
        </section>

        {/* Examples */}
        <section className="border-t border-zinc-100 bg-white py-16" aria-labelledby="examples">
          <div className="mx-auto max-w-6xl px-6">
            <h2 id="examples" className="text-xl font-semibold text-zinc-900">
              Resume examples by role
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {RESUME_EXAMPLES.map((e) => (
                <li key={e.slug}>
                  <Link
                    href={`/resume-examples/${e.slug}`}
                    className="inline-block rounded-full border border-zinc-200 px-4 py-2 text-sm text-zinc-700 hover:border-indigo-300 hover:text-indigo-700"
                  >
                    {e.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ + final CTA */}
        <section className="mx-auto max-w-3xl px-6 py-16" aria-labelledby="faq">
          <h2 id="faq" className="text-2xl font-semibold text-zinc-900">
            Frequently asked questions
          </h2>
          <div className="mt-6 divide-y divide-zinc-200 rounded-xl border border-zinc-200">
            {FAQ.map((f) => (
              <details key={f.q} className="group p-5">
                <summary className="cursor-pointer list-none font-medium text-zinc-900 marker:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {f.q}
                    <span aria-hidden className="text-zinc-400 transition-transform group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-6 text-zinc-600">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-12 rounded-2xl bg-indigo-600 px-6 py-10 text-center">
            <p className="text-2xl font-semibold text-white">Ready in about 15 minutes.</p>
            <p className="mt-2 text-indigo-100">Free to build, check and download.</p>
            <TrackedLink
              href="/build"
              event={{ name: "cta_click", props: { cta: "footer_build" } }}
              className="mt-6 inline-block rounded-md bg-white px-6 py-3 text-sm font-semibold text-indigo-700 hover:bg-indigo-50"
            >
              Build my resume
            </TrackedLink>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
