import { IntentLink } from "@/components/site/IntentLink";
import { FREE_FEATURES, PRODUCTS, formatRupees } from "@/lib/billing/plans";
import { BuyButton } from "./BuyButton";

function Check() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 flex-none text-indigo-600" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function PricingGrid({ paymentsEnabled }: { paymentsEnabled: boolean }) {
  const paid = [PRODUCTS.pack10, PRODUCTS.starter, PRODUCTS.pro];
  return (
    <div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6">
          <h3 className="text-base font-semibold text-zinc-900">Free</h3>
          <p className="mt-1 text-sm text-zinc-500">Everything you need to build and send a resume</p>
          <p className="mt-4">
            <span className="text-3xl font-bold text-zinc-900">₹0</span>
            <span className="text-sm text-zinc-500"> forever</span>
          </p>
          <ul className="mt-6 flex-1 space-y-2 text-sm text-zinc-700">
            {FREE_FEATURES.map((f) => (
              <li key={f} className="flex gap-2">
                <Check />
                {f}
              </li>
            ))}
          </ul>
          <IntentLink
            href="/build"
            className="mt-6 rounded-md border border-zinc-300 px-4 py-2.5 text-center text-sm font-semibold text-zinc-800 hover:border-indigo-400"
          >
            Start free
          </IntentLink>
        </div>

        {paid.map((p) => (
          <div
            key={p.id}
            className={`relative flex flex-col rounded-2xl border bg-white p-6 ${
              p.highlight ? "border-indigo-600 ring-1 ring-indigo-600" : "border-zinc-200"
            }`}
          >
            {p.highlight ? (
              <span className="absolute -top-3 left-6 rounded-full bg-indigo-600 px-3 py-0.5 text-xs font-semibold text-white">
                Most popular
              </span>
            ) : null}
            <h3 className="text-base font-semibold text-zinc-900">{p.name}</h3>
            <p className="mt-1 text-sm text-zinc-500">{p.tagline}</p>
            <p className="mt-4">
              <span className="text-3xl font-bold text-zinc-900">{formatRupees(p.pricePaise)}</span>
              <span className="text-sm text-zinc-500">{p.kind === "pass" ? " / 30 days" : " one-time"}</span>
            </p>
            <ul className="mt-6 flex-1 space-y-2 text-sm text-zinc-700">
              <li className="flex gap-2">
                <Check />
                Everything in Free
              </li>
              {p.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <Check />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <BuyButton
                productId={p.id}
                label={`Buy for ${formatRupees(p.pricePaise)}`}
                enabled={paymentsEnabled}
                highlight={p.highlight}
              />
            </div>
          </div>
        ))}
      </div>
      <p id="payments-note" className="mt-6 text-center text-sm text-zinc-500">
        {paymentsEnabled
          ? "Secure payments by Razorpay — UPI, cards and netbanking. Nothing auto-renews."
          : "Paid credit options are coming soon. Until then, every feature works on the free daily credits."}{" "}
        1 AI credit = one rewrite or tailoring request; reading an uploaded resume uses 2.
      </p>
    </div>
  );
}
