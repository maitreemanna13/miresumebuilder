import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { LegalPage } from "@/components/site/LegalPage";
import { SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description: `Get help with ${SITE_NAME} — support, payments, privacy and feedback.`,
  path: "/contact",
});

const TOPICS = [
  {
    title: "Payments and refunds",
    body: "Include your Razorpay payment ID so we can find the transaction quickly.",
    link: { href: "/refund-policy", label: "Refund policy" },
  },
  {
    title: "Privacy and data requests",
    body: "Access, correction or deletion of your account data. Email us from your account email address.",
    link: { href: "/privacy", label: "Privacy policy" },
  },
  {
    title: "Bugs and download problems",
    body: "Tell us the template, browser and device you used. A screenshot helps.",
  },
  {
    title: "Feedback and feature requests",
    body: "We read everything — especially if something was confusing.",
  },
];

export default function ContactPage() {
  return (
    <LegalPage
      title="Contact us"
      intro={
        <p>
          Email{" "}
          <a className="font-semibold text-indigo-700 underline" href={`mailto:${SUPPORT_EMAIL}`}>
            {SUPPORT_EMAIL}
          </a>
          . We usually reply within 2 business days.
        </p>
      }
    >
      <section>
        <h2>What to include</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {TOPICS.map((t) => (
            <div key={t.title} className="rounded-lg border border-zinc-200 p-4">
              <p className="font-semibold text-zinc-900">{t.title}</p>
              <p className="mt-1 text-sm text-zinc-600">{t.body}</p>
              {t.link ? (
                <Link href={t.link.href} className="mt-2 inline-block text-sm">
                  {t.link.label}
                </Link>
              ) : null}
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2>Please don&apos;t email your resume</h2>
        <p>
          We don&apos;t need it to help you, and it contains personal details. Describe the problem
          instead.
        </p>
      </section>
    </LegalPage>
  );
}
