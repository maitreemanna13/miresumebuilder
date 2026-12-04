import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { LegalPage } from "@/components/site/LegalPage";
import { SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${SITE_NAME} handles your resume, account and payment data.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={
        <p>
          The short version: <strong>your resume is stored in your own browser, not on our servers.</strong>{" "}
          We only process resume content when you ask us to — to read an uploaded file, generate a
          download, or run an AI suggestion — and we don&apos;t keep it afterwards.
        </p>
      }
    >
      <section>
        <h2>1. What we collect</h2>
        <ul>
          <li>
            <strong>Account details</strong> — when you sign in with Google or GitHub, we receive your
            name, email address and profile picture from that provider.
          </li>
          <li>
            <strong>Usage counts</strong> — how many times you&apos;ve signed in and downloaded a
            resume, and how many AI credits you&apos;ve used each day.
          </li>
          <li>
            <strong>Anonymous AI limits</strong> — if you use AI features without signing in, we count
            daily usage against a one-way, salted hash of your IP address. We never store the IP
            address itself.
          </li>
          <li>
            <strong>Payment records</strong> — if you buy credits: the product, amount, date and the
            payment provider&apos;s order and payment IDs. Card, UPI and bank details are handled
            entirely by our payment provider, Razorpay, and never reach our servers.
          </li>
          <li>
            <strong>Analytics</strong> — page views and anonymous product events (for example, &quot;a
            PDF was downloaded&quot;) via GoatCounter, which uses no cookies and collects no personal
            data. We never include resume content in analytics.
          </li>
        </ul>
      </section>

      <section>
        <h2>2. Your resume content</h2>
        <ul>
          <li>Resumes you create are saved in your browser&apos;s local storage on your device.</li>
          <li>
            When you <strong>download</strong> a PDF or Word file, the resume is sent to our server,
            turned into the file, and returned to you. It isn&apos;t saved.
          </li>
          <li>
            When you <strong>upload</strong> a resume, or use an <strong>AI feature</strong>, the
            relevant text is sent to our server and to our AI provider, Anthropic, to process the
            request. We don&apos;t store it. Anthropic processes it under its commercial API terms.
          </li>
          <li>
            The <strong>ATS check and job keyword match</strong> run entirely in your browser — the
            resume and job description aren&apos;t uploaded.
          </li>
          <li>
            Clearing your browser data deletes your saved resume. Download a copy if you want to keep
            it.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. How we use data</h2>
        <ul>
          <li>To provide the service: sign-in, downloads, AI features and credits.</li>
          <li>To prevent abuse, such as automated use of the AI features.</li>
          <li>To understand, in aggregate, which features help people and where they get stuck.</li>
        </ul>
        <p className="mt-2">We do not sell your data or use it for advertising.</p>
      </section>

      <section>
        <h2>4. Who processes data for us</h2>
        <ul>
          <li>Google and GitHub — sign-in.</li>
          <li>Anthropic — AI processing of uploaded resumes and AI requests.</li>
          <li>Razorpay — payments.</li>
          <li>GoatCounter — privacy-friendly analytics.</li>
          <li>Our hosting and database providers — running the site and storing account records.</li>
        </ul>
      </section>

      <section>
        <h2>5. Cookies</h2>
        <p>
          We use only the cookies needed to keep you signed in. We don&apos;t use advertising or
          tracking cookies.
        </p>
      </section>

      <section>
        <h2>6. Retention and deletion</h2>
        <p>
          Account and payment records are kept while your account is active and as long as required
          for tax and accounting law. Daily AI usage counters are only needed for the day they
          relate to. To delete your account and associated records, email us from your account email
          address.
        </p>
      </section>

      <section>
        <h2>7. Your rights</h2>
        <p>
          Under India&apos;s Digital Personal Data Protection Act, 2023 and other applicable laws, you
          can ask to access, correct or erase your personal data, or withdraw consent. Contact us at{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> — this address also serves as our
          grievance contact. We aim to respond within 7 days.
        </p>
      </section>

      <section>
        <h2>8. Children</h2>
        <p>The service is intended for people aged 16 and over.</p>
      </section>

      <section>
        <h2>9. Changes</h2>
        <p>
          If we change this policy, we&apos;ll update the date above. Significant changes will be
          highlighted on the site. See also our <Link href="/terms">Terms</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
