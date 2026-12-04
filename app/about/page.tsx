import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { LegalPage } from "@/components/site/LegalPage";
import { BRAND_LINE, ECOSYSTEM_LINKS, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description: `Why ${SITE_NAME} exists: professional resume tools that are honest, private and affordable.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <LegalPage
      title={`About ${SITE_NAME}`}
      showUpdated={false}
      intro={<p className="font-serif text-xl italic text-ink">{BRAND_LINE}</p>}
    >
      <section>
        <h2>Why we built it</h2>
        <p className="mt-2">
          A good resume shouldn&apos;t depend on what you can afford. {SITE_NAME} gives everyone the
          same professionally designed templates, a clear ATS check and careful AI writing help,
          free to start and priced in rupees, not dollars.
        </p>
      </section>
      <section>
        <h2>What we won&apos;t do</h2>
        <ul>
          <li>Invent experience, skills or numbers. The AI only rewords what you already wrote, and you approve every change.</li>
          <li>Promise interviews. Our ATS score explains how readable your resume is, not what a particular employer will decide.</li>
          <li>Hold your resume hostage. It&apos;s saved in your own browser, and you can download it as PDF or Word.</li>
          <li>Sign you up for something that renews without asking.</li>
        </ul>
      </section>
      <section>
        <h2>Who makes it</h2>
        <p className="mt-2">
          {SITE_NAME} is an independent product. For technical interview preparation, see{" "}
          <a href={ECOSYSTEM_LINKS[0].href} target="_blank" rel="noopener">
            {ECOSYSTEM_LINKS[0].label}
          </a>
          ; the maker&apos;s work is at{" "}
          <a href={ECOSYSTEM_LINKS[1].href} target="_blank" rel="noopener">
            {ECOSYSTEM_LINKS[1].href.replace(/^https:\/\/|\/$/g, "")}
          </a>
          .
        </p>
      </section>
      <p>
        Questions or feedback? <Link href="/contact">Contact us</Link>.
      </p>
    </LegalPage>
  );
}
