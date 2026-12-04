import type { Metadata } from "next";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import Link from "next/link";
import { LegalPage } from "@/components/site/LegalPage";
import { FAQ } from "@/lib/content/faq";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description: `Answers about ${SITE_NAME}: pricing, accounts, ATS scores, AI writing help, privacy and data deletion.`,
  path: "/faq",
});


export default function FaqPage() {
  return (
    <LegalPage title="Frequently asked questions" showUpdated={false}>
      <JsonLd data={faqJsonLd(FAQ)} />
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
