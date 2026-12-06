import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { PricingGrid } from "@/components/billing/PricingGrid";
import { PricingViewTracker } from "@/components/billing/PricingViewTracker";
import { paymentsEnabled } from "@/lib/billing/razorpay";

export const metadata: Metadata = pageMetadata({
  title: "Pricing — AI Credits from ₹10",
  description:
    "Build, check and download resumes free. Optional AI credits from ₹10 one-time, or 30-day passes at ₹29 and ₹49. No subscriptions, nothing auto-renews.",
  path: "/pricing",
});

// Reads the PAYMENTS_ENABLED flag at request time, so flipping it doesn't
// need a rebuild.
export const dynamic = "force-dynamic";

const FAQ = [
  {
    q: "What's free?",
    a: "All templates, unlimited editing, unlimited PDF and Word downloads, the ATS checker and job keyword matching — plus free AI credits every day.",
  },
  {
    q: "What uses AI credits?",
    a: "Asking the AI to rewrite or tailor your resume uses 1 credit, and so does drafting a cover letter or rewriting one of its paragraphs. Reading an uploaded PDF/Word resume uses 2. If an AI action fails on our side, the credit is returned automatically.",
  },
  {
    q: "Is this a subscription?",
    a: "No. Passes last 30 days and then simply end — you're never charged again unless you choose to buy.",
  },
  {
    q: "Can I get a refund?",
    a: "Yes — unused purchases can be refunded in full within 7 days.",
  },
];

export default function PricingPage() {
  return (
    <div className="flex min-h-full flex-col bg-zinc-50">
      <PricingViewTracker />
      <SiteHeader />
      <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Simple, honest pricing
          </h1>
          <p className="mt-3 text-lg text-zinc-600">
            Building and downloading your resume is free. Pay only if you want more AI help — from
            ₹10, with no subscription.
          </p>
        </div>
        <div className="mt-12">
          <PricingGrid paymentsEnabled={paymentsEnabled()} />
        </div>
        <section className="mx-auto mt-16 max-w-3xl" aria-labelledby="pricing-faq">
          <h2 id="pricing-faq" className="text-xl font-semibold text-zinc-900">
            Pricing questions
          </h2>
          <dl className="mt-4 space-y-4">
            {FAQ.map((f) => (
              <div key={f.q} className="rounded-lg border border-zinc-200 bg-white p-4">
                <dt className="font-medium text-zinc-900">{f.q}</dt>
                <dd className="mt-1 text-sm text-zinc-600">{f.a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm text-zinc-500">
            See our <Link className="underline" href="/refund-policy">refund policy</Link> and{" "}
            <Link className="underline" href="/terms">terms</Link>.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
