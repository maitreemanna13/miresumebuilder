import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  FileDown,
  FilePlus2,
  FileUp,
  LayoutTemplate,
  Lock,
  Palette,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  Target,
  Wand2,
} from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { PricingGrid } from "@/components/billing/PricingGrid";
import { TrackedLink } from "@/components/site/TrackedLink";
import { LivePreview } from "@/components/landing/LivePreview";
import { SignatureSection } from "@/components/landing/SignatureSection";
import { SignatureStardustBackground } from "@/components/landing/SignatureStardustBackground";
import { TEMPLATE_NAMES } from "@/templates/names";
import { isAtsSafe } from "@/templates/catalog";
import { ACCENT_COLORS } from "@/templates/shared/colorPalette";
import { RESUME_EXAMPLES, getResumeExample } from "@/lib/content/resumeExamples";
import { exampleImage } from "@/lib/content/exampleImages";

// The homepage's popular professions, in this order.
const HOME_EXAMPLES = [
  ["civil-engineer", "Civil Engineer"],
  ["mechanical-engineer", "Mechanical Engineer"],
  ["electrical-engineer", "Electrical Engineer"],
  ["teacher", "Teacher"],
  ["accountant", "Accountant"],
  ["nurse", "Nurse"],
  ["sales-executive", "Sales Executive"],
  ["software-engineer", "Software Engineer"],
  ["fresher", "Fresher"],
].flatMap(([slug, label]) => (getResumeExample(slug) ? [{ slug, label }] : []));
import { FAQ } from "@/lib/content/faq";
import { PRODUCTS, formatRupees } from "@/lib/billing/plans";
import { paymentsEnabled } from "@/lib/billing/razorpay";
import { BRAND_LINE, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { JsonLd } from "@/components/seo/JsonLd";

// Counts come from the code, never hardcoded, so the copy can't go stale.
const TEMPLATE_COUNT = Object.keys(TEMPLATE_NAMES).length;
const ATS_SAFE_COUNT = Object.keys(TEMPLATE_NAMES).filter(isAtsSafe).length;
const COLOR_COUNT = ACCENT_COLORS.length;
const LOWEST_PRICE = formatRupees(Math.min(...Object.values(PRODUCTS).map((p) => p.pricePaise)));

const HIGHLIGHTS = [
  { value: String(TEMPLATE_COUNT), label: "professional templates" },
  { value: String(COLOR_COUNT), label: "accent colours" },
  { value: "AI", label: "writing assistance" },
  { value: "Live", label: "resume preview" },
  { value: "PDF + Word", label: "export" },
];


const JOURNEYS = [
  {
    id: "create",
    icon: FilePlus2,
    title: "Create a new resume",
    body: "Start from a template or an example for your role, and fill in simple forms with a live preview.",
    cta: "Start building",
    href: "/build",
  },
  {
    id: "upload",
    icon: FileUp,
    title: "Improve an existing resume",
    body: "Import your PDF or Word file. We read it into the editor so you can restyle and refine instead of retyping.",
    cta: "Import resume",
    href: "/upload",
  },
  {
    id: "check",
    icon: ScanSearch,
    title: "Check compatibility",
    body: "See how readable your resume is for applicant tracking systems, with a reason and a fix for every issue.",
    cta: "Check my resume",
    href: "/ats-resume-checker",
  },
  {
    id: "tailor",
    icon: Target,
    title: "Tailor to a job",
    body: "Paste a job description to find missing keywords, then rephrase your real experience to match.",
    cta: "Match to a job",
    href: "/ats-resume-checker?tab=job",
  },
];

const STEPS = [
  {
    title: "Choose a template or upload your resume",
    body: `Pick from ${TEMPLATE_COUNT} designs, or import the resume you already have.`,
  },
  {
    title: "Personalise with intelligent assistance",
    body: "Edit in simple forms. Ask the AI to sharpen wording. You approve every change.",
  },
  {
    title: "Preview and download",
    body: "Watch the page update as you type, then download a PDF or Word file.",
  },
];

const ALSO_INCLUDED = [
  { icon: Palette, title: "Live customisation", body: `${COLOR_COUNT} accent colours and instant template switching without losing a word.` },
  { icon: LayoutTemplate, title: "Professional templates", body: `${ATS_SAFE_COUNT} ATS-safe single-column layouts, plus designs for creative roles.` },
  { icon: FileUp, title: "Resume import", body: "Upload a PDF or Word resume and keep editing where you left off." },
  { icon: FileDown, title: "PDF and Word export", body: "Real, selectable text that job portals can read." },
  { icon: Lock, title: "Privacy and data control", body: "Saved in your browser, not our database. Clear it any time." },
];

const PRIVACY_POINTS = [
  {
    title: "Stored on your device",
    body: "Your resume is saved in your own browser, not in our database. No account is needed to start.",
  },
  {
    title: "Processed only when you ask",
    body: "Content leaves your device only to create a download, read an upload or run an AI request, and isn't stored.",
  },
  {
    title: "AI that won't invent things",
    body: "The assistant can't change employers, titles or dates, is told never to fabricate, and you approve every edit.",
  },
];

// Title, description and social cards come from the root layout.
export const metadata: Metadata = { alternates: { canonical: "/" } };

// No ratings or review counts: we don't have verified ones to show.
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebApplication",
      name: SITE_NAME,
      description:
        "Resume builder with professional templates, live preview, an explainable ATS check, job keyword matching and AI writing help.",
      url: `${SITE_URL}/resume-builder`,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      publisher: { "@id": `${SITE_URL}/#organization` },
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    },
  ],
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-accent-ink">{children}</p>;
}

function SectionHeading({ id, title, lead, center = false }: { id: string; title: string; lead?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <h2 id={id} className="text-[1.75rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2.25rem]">
        {title}
      </h2>
      {lead ? <p className="mt-4 text-base leading-7 text-muted sm:text-lg">{lead}</p> : null}
    </div>
  );
}

/** Product preview: the editor frame, a real rendered template, an AI suggestion card. */
function EditorShowcase() {
  return (
    <div
      role="img"
      aria-label="The resume editor: a form for work experience beside a live resume preview, with an AI rewording suggestion waiting for approval."
      className="relative mx-auto w-full max-w-[600px] lg:mx-0"
    >
      <div aria-hidden className="overflow-hidden rounded-2xl border border-line bg-surface shadow-lg">
        <div className="flex h-11 items-center justify-between border-b border-line px-4">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-display font-semibold text-ink">Jordan Rivera — Resume</span>
            <span className="flex items-center gap-1 text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Saved
            </span>
          </div>
          <span className="rounded-md bg-plum px-2.5 py-1 font-display text-[11px] font-semibold text-on-plum">Download</span>
        </div>
        <div className="grid sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="hidden border-r border-line p-4 sm:block">
            <div className="flex gap-3 border-b border-line pb-2 text-[11px] font-medium text-muted">
              <span>Contact</span>
              <span>Summary</span>
              <span className="text-accent-ink">Experience</span>
            </div>
            {[
              ["Role", "Senior Backend Engineer"],
              ["Company", "Northwind Systems"],
              ["Dates", "Jun 2021 – Present"],
            ].map(([label, value]) => (
              <div key={label} className="mt-3">
                <p className="text-[10px] font-medium text-muted">{label}</p>
                <p className="mt-1 truncate rounded-md border border-line bg-page px-2 py-1.5 text-[11px] text-ink">{value}</p>
              </div>
            ))}
            <p className="mt-3 text-[10px] font-medium text-muted">Highlights</p>
            <div className="mt-1 space-y-1.5 rounded-md border border-line bg-page p-2 text-[10.5px] leading-snug text-ink">
              <p>• Designed and led migration to event-driven microservices…</p>
              <p>• Built an internal rate-limiting and quota service…</p>
              <p className="rounded bg-blush px-1 py-0.5">• Responsible for billing pipeline, $2M+/month…</p>
            </div>
          </div>
          <div className="bg-zinc-100 p-4 sm:p-5">
            <div className="overflow-hidden rounded-sm shadow-md">
              <LivePreview templateId="executive" accentColor="#b76e79" scale={1.25} />
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden
        className="relative mx-4 -mt-10 rounded-xl border border-line bg-surface p-4 shadow-lg sm:absolute sm:-left-8 sm:bottom-10 sm:mx-0 sm:mt-0 sm:w-[300px]"
      >
        <p className="flex items-center gap-1.5 font-display text-xs font-semibold text-accent-ink">
          <Sparkles className="h-3.5 w-3.5" strokeWidth={2} /> AI suggestion
        </p>
        <p className="mt-2 text-[11.5px] leading-snug text-muted line-through decoration-rose/70">
          Responsible for billing pipeline, $2M+/month transactions, no data loss.
        </p>
        <p className="mt-1.5 text-[12px] leading-snug text-ink">
          Owned the billing pipeline processing $2M+/month in transactions with zero data-loss incidents.
        </p>
        <div className="mt-3 flex gap-2">
          <span className="rounded-md bg-plum px-2.5 py-1 font-display text-[11px] font-semibold text-on-plum">Accept</span>
          <span className="rounded-md border border-line px-2.5 py-1 font-display text-[11px] font-medium text-ink">Reject</span>
        </div>
      </div>

      <div
        aria-hidden
        className="absolute -right-2 top-16 hidden items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 font-display text-[11px] font-semibold text-ink shadow-md sm:flex"
      >
        <FileDown className="h-3.5 w-3.5 text-accent-ink" /> PDF · Word
      </div>
    </div>
  );
}

function AiDemo() {
  return (
    <div aria-hidden className="rounded-2xl border border-line bg-surface p-5 shadow-md">
      <p className="font-display text-xs font-semibold text-muted">“Remove I, me and my from my summary”</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg bg-surface-2 p-3">
          <p className="font-display text-[11px] font-semibold uppercase tracking-wider text-muted">Original</p>
          <p className="mt-2 text-sm leading-6 text-ink">
            I am a backend engineer with 7+ years building distributed systems. I led the migration of a
            monolith to microservices.
          </p>
        </div>
        <div className="rounded-lg bg-blush p-3">
          <p className="font-display text-[11px] font-semibold uppercase tracking-wider text-accent-ink">Suggested</p>
          <p className="mt-2 text-sm leading-6 text-ink">
            Backend engineer with 7+ years building distributed systems. Led the migration of a monolith to
            microservices.
          </p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-md bg-plum px-3 py-1.5 font-display text-xs font-semibold text-on-plum">Accept</span>
        <span className="rounded-md border border-line px-3 py-1.5 font-display text-xs font-medium text-ink">Reject</span>
      </div>
    </div>
  );
}

function AtsDemo() {
  return (
    <div aria-hidden className="rounded-2xl border border-line bg-surface p-5 shadow-md">
      <div className="flex items-center gap-4">
        <svg viewBox="0 0 36 36" className="h-20 w-20 -rotate-90">
          <circle cx="18" cy="18" r="15.5" fill="none" strokeWidth="3.5" className="stroke-zinc-100" />
          <circle cx="18" cy="18" r="15.5" fill="none" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="76 100" pathLength={100} className="stroke-plum" />
        </svg>
        <div>
          <p className="font-display text-2xl font-semibold text-ink">78<span className="text-sm text-muted"> / 100</span></p>
          <p className="text-sm text-muted">3 fixes would take this above 90</p>
        </div>
      </div>
      <ul className="mt-5 space-y-2.5 text-sm text-ink">
        <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> Dates on every role</li>
        <li className="flex gap-2"><span className="w-4 text-center font-bold text-amber-600">!</span> 2 bullets start with “Responsible for”</li>
        <li className="flex gap-2"><span className="w-4 text-center font-bold text-amber-600">!</span> Only 1 in 5 bullets includes a number</li>
        <li className="flex gap-2"><span className="w-4 text-center font-bold text-red-600">×</span> Two-column layout may be misread</li>
      </ul>
      <p className="mt-4 text-xs text-muted">Example report</p>
    </div>
  );
}

function MatchDemo() {
  const matched = ["Kafka", "PostgreSQL", "Microservices", "REST APIs"];
  const missing = ["Kubernetes", "Terraform"];
  return (
    <div aria-hidden className="rounded-2xl border border-line bg-surface p-5 shadow-md">
      <p className="font-display text-sm font-semibold text-ink">Keyword match: 67%</p>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-zinc-100">
        <div className="h-full w-2/3 rounded-full bg-plum" />
      </div>
      <p className="mt-5 font-display text-[11px] font-semibold uppercase tracking-wider text-muted">Already in your resume</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {matched.map((k) => (
          <span key={k} className="rounded-md bg-blush px-2 py-1 text-xs font-medium text-ink">{k}</span>
        ))}
      </div>
      <p className="mt-4 font-display text-[11px] font-semibold uppercase tracking-wider text-muted">Missing — add only if true</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {missing.map((k) => (
          <span key={k} className="rounded-md border border-dashed border-zinc-300 px-2 py-1 text-xs font-medium text-muted">{k}</span>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted">Example result</p>
    </div>
  );
}

const DEMOS = [
  {
    id: "ai",
    icon: Wand2,
    eyebrow: "AI writing assistance",
    title: "Sharper wording. Your facts, untouched.",
    body: "Ask for stronger verbs, shorter bullets or a tighter summary. You see the original and the suggestion side by side, and nothing changes until you accept it.",
    href: "/build?section=ai",
    cta: "Try the assistant",
    Demo: AiDemo,
  },
  {
    id: "ats",
    icon: ScanSearch,
    eyebrow: "Resume analysis",
    title: "A score that explains itself.",
    body: "Every check shows why it matters and how to fix it: layout, dates, contact details, weak openers, missing numbers. It runs in your browser, so it's instant and unlimited.",
    href: "/ats-resume-checker",
    cta: "Run a free check",
    Demo: AtsDemo,
  },
  {
    id: "match",
    icon: Target,
    eyebrow: "Job description matching",
    title: "See what the job asks for.",
    body: "Paste a job post to find keywords you already cover and the ones you don't. We never suggest adding skills you don't have.",
    href: "/ats-resume-checker?tab=job",
    cta: "Match to a job",
    Demo: MatchDemo,
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-1 flex-col bg-page">
      <JsonLd data={STRUCTURED_DATA} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <SiteHeader />

      <main id="main">
        {/* B. Hero */}
        <section className="relative isolate overflow-hidden border-b border-line bg-hero" aria-labelledby="hero-title">
          <SignatureStardustBackground />
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16 lg:px-8 lg:py-24">
            <div className="max-w-xl">
              <Eyebrow>{BRAND_LINE}</Eyebrow>
              <h1
                id="hero-title"
                className="mt-5 font-serif text-[2.25rem] font-medium leading-[1.1] tracking-[-0.02em] text-ink sm:text-5xl lg:text-[3.75rem]"
              >
                Your experience deserves <em className="text-accent-ink">a beautiful resume.</em>
              </h1>
              <p className="mt-6 text-lg leading-8 text-muted">
                Stand out with professionally designed templates, intelligent writing assistance and a
                resume that tells your story.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <TrackedLink
                  href="/build"
                  prefetchOnIntent
                  event={{ name: "cta_click", props: { cta: "hero_create" } }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-plum px-6 py-3.5 font-display text-sm font-semibold text-on-plum shadow-sm transition-colors hover:bg-plum-hover"
                >
                  Create My Resume <ArrowRight aria-hidden className="h-4 w-4" />
                </TrackedLink>
                <TrackedLink
                  href="/upload"
                  event={{ name: "cta_click", props: { cta: "hero_import" } }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-surface px-6 py-3.5 font-display text-sm font-semibold text-ink transition-colors hover:bg-hover"
                >
                  <FileUp aria-hidden className="h-4 w-4" /> Import Resume
                </TrackedLink>
              </div>
              <p className="mt-5 text-sm text-muted">Free to start. No credit card required.</p>
            </div>
            <EditorShowcase />
          </div>
        </section>

        {/* C. Highlights */}
        <section aria-label="Highlights" className="border-b border-line bg-surface">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-6 px-4 py-8 sm:grid-cols-3 sm:px-6 lg:grid-cols-5 lg:px-8">
            {HIGHLIGHTS.map((h) => (
              <div key={h.label} className="flex flex-col items-center text-center">
                <dt className="order-2 text-sm text-muted">{h.label}</dt>
                <dd className="order-1 font-serif text-2xl font-medium text-ink sm:text-[1.75rem]">{h.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* E. Journeys */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24" aria-labelledby="journeys">
          <SectionHeading id="journeys" title="Where are you starting from?" lead="Four ways in, depending on what you already have." />
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEYS.map((j) => (
              <TrackedLink
                key={j.id}
                href={j.href}
                prefetchOnIntent={j.href.startsWith("/build")}
                event={{ name: "journey_start", props: { journey: j.id } }}
                className="group flex flex-col bg-surface p-6 transition-colors hover:bg-hover"
              >
                <j.icon aria-hidden className="h-6 w-6 text-accent-ink" strokeWidth={1.6} />
                <h3 className="mt-5 text-lg font-semibold text-ink">{j.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted">{j.body}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-accent-ink">
                  {j.cta}
                  <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </TrackedLink>
            ))}
          </div>
        </section>

        {/* D. Signature Collection */}
        <SignatureSection />

        {/* F. How it works */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24" aria-labelledby="how">
          <SectionHeading id="how" title="How it works" center />
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {STEPS.map((s, i) => (
              <li key={s.title} className="border-t border-line pt-6">
                <span aria-hidden className="font-serif text-4xl italic text-rose">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* G. Feature demonstrations */}
        <section className="border-t border-line bg-surface py-20 lg:py-24" aria-labelledby="features">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              id="features"
              title="Everything you need, nothing you don't."
              lead="A closer look at what you get inside the editor."
              center
            />
            <div className="mt-16 space-y-20">
              {DEMOS.map((d, i) => (
                <div key={d.id} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                  <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <p className="flex items-center gap-2 font-display text-sm font-semibold text-accent-ink">
                      <d.icon aria-hidden className="h-4 w-4" /> {d.eyebrow}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold leading-tight text-ink sm:text-[1.75rem]">{d.title}</h3>
                    <p className="mt-4 max-w-lg text-base leading-7 text-muted">{d.body}</p>
                    <TrackedLink
                      href={d.href}
                      event={{ name: "cta_click", props: { cta: `demo_${d.id}` } }}
                      className="mt-6 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-accent-ink hover:underline hover:underline-offset-4"
                    >
                      {d.cta} <ArrowRight aria-hidden className="h-4 w-4" />
                    </TrackedLink>
                  </div>
                  <d.Demo />
                </div>
              ))}
            </div>
            <div className="mt-20 grid gap-8 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-5">
              {ALSO_INCLUDED.map((f) => (
                <div key={f.title}>
                  <f.icon aria-hidden className="h-5 w-5 text-accent-ink" strokeWidth={1.6} />
                  <h3 className="mt-3 text-base font-semibold text-ink">{f.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-muted">{f.body}</p>
                </div>
              ))}
            </div>
            <div aria-hidden className="mt-8 flex flex-wrap gap-1.5">
              {ACCENT_COLORS.map((c) => (
                <span key={c.value} title={c.name} className="h-4 w-4 rounded-full ring-1 ring-black/5" style={{ backgroundColor: c.value }} />
              ))}
            </div>
          </div>
        </section>

        {/* H. Pricing */}
        <section className="border-t border-line bg-hero py-20 lg:py-24" aria-labelledby="pricing">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              id="pricing"
              title="Big career ambitions. Small price."
              lead={`Professional career tools should be accessible to everyone. Building, checking and downloading are free; extra AI help starts at ${LOWEST_PRICE}.`}
              center
            />
            <div className="mt-12">
              <PricingGrid paymentsEnabled={paymentsEnabled()} />
            </div>
          </div>
        </section>

        {/* I. Privacy */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24" aria-labelledby="privacy">
          <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
            <div>
              <ShieldCheck aria-hidden className="h-7 w-7 text-accent-ink" strokeWidth={1.5} />
              <h2 id="privacy" className="mt-4 text-[1.75rem] font-semibold leading-tight text-ink sm:text-[2.25rem]">
                Your resume stays yours.
              </h2>
              <Link href="/privacy" className="mt-4 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-accent-ink hover:underline hover:underline-offset-4">
                Read our privacy policy <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-8 sm:grid-cols-3">
              {PRIVACY_POINTS.map((p) => (
                <div key={p.title} className="border-t border-line pt-5">
                  <h3 className="text-base font-semibold text-ink">{p.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Resume examples by profession */}
        <section className="border-t border-line py-20" aria-labelledby="examples">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h2 id="examples" className="text-[1.75rem] font-semibold text-ink sm:text-[2.25rem]">
                  Start with a resume written for your profession.
                </h2>
                <p className="mt-4 text-base leading-7 text-muted">
                  Not sure what to write? Choose a professionally written resume example, personalise it and make it your own.
                </p>
              </div>
              <Link
                href="/resume-examples"
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-plum px-5 py-3 font-display text-sm font-semibold text-on-plum transition-colors hover:bg-plum-hover lg:self-auto"
              >
                Browse All Resume Examples <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </div>
            <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {HOME_EXAMPLES.map((e) => (
                <li key={e.slug}>
                  <Link
                    href={`/resume-examples/${e.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-plum"
                  >
                    <span className="block h-36 overflow-hidden border-b border-line bg-[#fff] sm:h-44">
                      {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized static WebP */}
                      <img
                        src={exampleImage(e.slug, 400)}
                        width={400}
                        height={518}
                        loading="lazy"
                        decoding="async"
                        alt=""
                        className="w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </span>
                    <span className="flex flex-1 items-center justify-between gap-2 px-3.5 py-3">
                      <span className="font-display text-sm font-semibold text-ink">{e.label}</span>
                      <ArrowRight aria-hidden className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/resume-examples"
                  className="flex h-full min-h-40 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-line bg-blush p-4 text-center transition-colors hover:border-plum"
                >
                  <span className="font-display text-2xl font-semibold text-ink">{RESUME_EXAMPLES.length}+</span>
                  <span className="text-sm text-muted">professions and career stages</span>
                  <span className="font-display text-sm font-semibold text-accent-ink">See all →</span>
                </Link>
              </li>
            </ul>
          </div>
        </section>

        {/* FAQ (full list with structured data lives on /faq) */}
        <section className="border-t border-line py-20" aria-labelledby="faq">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 id="faq" className="text-[1.75rem] font-semibold text-ink sm:text-[2.25rem]">Questions, answered</h2>
            <div className="mt-8 divide-y divide-line border-y border-line">
              {FAQ.slice(0, 5).map((f) => (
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
            <Link href="/faq" className="mt-6 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-accent-ink hover:underline hover:underline-offset-4">
              All questions <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-4 pb-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-2xl bg-plum px-6 py-14 text-center sm:py-16">
            <p className="font-serif text-3xl italic text-on-plum sm:text-[2.5rem]">{BRAND_LINE}</p>
            <p className="mt-3 text-on-plum/80">Free to build, check and download.</p>
            <TrackedLink
              href="/build"
              prefetchOnIntent
              event={{ name: "cta_click", props: { cta: "footer_create" } }}
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#fff] px-6 py-3.5 font-display text-sm font-semibold text-[#702d55] transition-colors hover:bg-[#fbeef4]"
            >
              Create My Resume <ArrowRight aria-hidden className="h-4 w-4" />
            </TrackedLink>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
