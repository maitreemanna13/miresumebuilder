import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { LegalPage } from "@/components/site/LegalPage";
import { SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description: `The terms for using ${SITE_NAME}.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" intro={<p>By using {SITE_NAME}, you agree to these terms.</p>}>
      <section>
        <h2>1. The service</h2>
        <p>
          {SITE_NAME} helps you write, check and format resumes. Core features — templates, editing,
          downloads and ATS checks — are free. AI features use credits: a free daily allowance, plus
          optional paid credit packs and 30-day passes.
        </p>
      </section>

      <section>
        <h2>2. Your content and honesty</h2>
        <ul>
          <li>You own your resume content. We claim no rights to it.</li>
          <li>
            You are responsible for making sure your resume is accurate. AI suggestions are designed
            not to invent experience, but they can be wrong — review every suggestion before you
            accept it.
          </li>
          <li>Don&apos;t use the service to create resumes containing false or misleading claims.</li>
        </ul>
      </section>

      <section>
        <h2>3. No guarantee of outcomes</h2>
        <p>
          ATS scores and keyword matches are guidance based on common practices. They can&apos;t
          predict how a particular employer&apos;s system or recruiter will assess your application,
          and we don&apos;t guarantee interviews or job offers.
        </p>
      </section>

      <section>
        <h2>4. Accounts and acceptable use</h2>
        <ul>
          <li>You sign in with Google or GitHub and are responsible for activity on your account.</li>
          <li>
            Don&apos;t abuse the service: no automated or bulk requests, attempts to bypass credit
            limits, reverse engineering, or uploading malicious files.
          </li>
          <li>We may suspend accounts that break these terms.</li>
        </ul>
      </section>

      <section>
        <h2>5. Payments and credits</h2>
        <ul>
          <li>Prices are in Indian Rupees and shown before you pay. Payments are processed by Razorpay.</li>
          <li>Credit packs don&apos;t expire. 30-day passes and their credits end 30 days after purchase.</li>
          <li>
            Passes <strong>do not auto-renew</strong>. You&apos;re only charged when you choose to buy.
          </li>
          <li>Credits have no cash value and can&apos;t be transferred.</li>
          <li>
            If an AI action fails because of an error on our side, the credit is returned automatically.
          </li>
          <li>
            Refunds are covered by our <Link href="/refund-policy">Refund Policy</Link>.
          </li>
        </ul>
      </section>

      <section>
        <h2>6. Availability and changes</h2>
        <p>
          We work to keep the service available but can&apos;t promise it will be uninterrupted. We
          may change features or prices; price changes never affect credits or passes you&apos;ve
          already bought.
        </p>
      </section>

      <section>
        <h2>7. Liability</h2>
        <p>
          The service is provided &quot;as is&quot;. To the extent permitted by law, our total
          liability to you is limited to the amount you paid us in the 3 months before the claim.
        </p>
      </section>

      <section>
        <h2>8. Governing law</h2>
        <p>These terms are governed by the laws of India.</p>
      </section>

      <section>
        <h2>9. Contact</h2>
        <p>
          Questions about these terms: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
      </section>
    </LegalPage>
  );
}
