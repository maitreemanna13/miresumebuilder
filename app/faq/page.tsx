import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/site/LegalPage";
import { FAQ } from "@/lib/content/faq";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: `Answers about ${SITE_NAME}: pricing, accounts, ATS scores, AI writing help, privacy and data deletion.`,
  alternates: { canonical: "/faq" },
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FaqPage() {
  return (
    <LegalPage title="Frequently asked questions" showUpdated={false}>
      <script
        type="application/ld+json"
        // Static content from lib/content/faq.ts — not user input.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
      <div className="divide-y divide-zinc-200 border-y border-zinc-200">
        {FAQ.map((f) => (
          <section key={f.q} className="py-6">
            <h2>{f.q}</h2>
            <p className="mt-2">{f.a}</p>
          </section>
        ))}
      </div>
      <p>
        Still stuck? <Link href="/contact">Contact us</Link>.
      </p>
    </LegalPage>
  );
}
