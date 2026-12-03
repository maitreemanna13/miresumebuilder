import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/site/LegalPage";
import { SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Refund & Cancellation Policy",
  description: `Refunds and cancellations for ${SITE_NAME} credit packs and passes.`,
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund & Cancellation Policy"
      intro={
        <p>
          Our paid options are small, one-time purchases. Nothing auto-renews, so there&apos;s never
          a subscription to cancel.
        </p>
      }
    >
      <section>
        <h2>1. Unused purchases — full refund within 7 days</h2>
        <p>
          If you haven&apos;t used any of the paid credits from a purchase, you can ask for a full
          refund within 7 days of buying it.
        </p>
      </section>

      <section>
        <h2>2. Partly used purchases</h2>
        <p>
          Once paid credits have been used, the purchase is generally non-refundable, because the AI
          processing cost has already been incurred. If something went wrong, write to us anyway — we
          review every request.
        </p>
      </section>

      <section>
        <h2>3. Failed AI actions</h2>
        <p>
          If an AI action fails because of an error on our side, its credit is returned to your
          balance automatically. You don&apos;t need to ask.
        </p>
      </section>

      <section>
        <h2>4. Payment problems</h2>
        <ul>
          <li>
            <strong>Charged twice</strong> — the duplicate payment is refunded in full.
          </li>
          <li>
            <strong>Paid but no credits received</strong> — email us with your payment ID. We&apos;ll
            add the credits or refund you in full.
          </li>
        </ul>
      </section>

      <section>
        <h2 id="cancellation">5. Cancellation</h2>
        <p>
          30-day passes don&apos;t auto-renew, so there&apos;s nothing to cancel — a pass simply ends
          after 30 days. Credit packs never expire.
        </p>
      </section>

      <section>
        <h2>6. How to request a refund</h2>
        <p>
          Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> from your account email address
          with the Razorpay payment ID (it&apos;s in your payment confirmation). Approved refunds go
          back to the original payment method through Razorpay, usually within 5–7 business days.
        </p>
      </section>
    </LegalPage>
  );
}
