"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import type { ProductId } from "@/lib/billing/plans";
import { track } from "@/lib/analytics";

interface RazorpayResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

function loadCheckoutScript(): Promise<void> {
  if (window.Razorpay) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Couldn't load the payment window. Check your connection."));
    document.body.appendChild(script);
  });
}

export function BuyButton({
  productId,
  label,
  enabled,
  highlight,
}: {
  productId: ProductId;
  label: string;
  enabled: boolean;
  highlight?: boolean;
}) {
  const router = useRouter();
  const { status } = useSession();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  const base = `w-full rounded-md px-4 py-2.5 text-sm font-semibold ${
    highlight ? "bg-indigo-600 text-white hover:bg-indigo-700" : "border border-zinc-300 text-zinc-800 hover:border-indigo-400"
  } disabled:cursor-not-allowed disabled:opacity-60`;

  if (!enabled) {
    return (
      <button type="button" disabled className={base} aria-describedby="payments-note">
        Coming soon
      </button>
    );
  }

  async function buy() {
    setMessage(null);
    if (status !== "authenticated") {
      router.push("/login?callbackUrl=/pricing");
      return;
    }
    setBusy(true);
    track("checkout_started", { product: productId });
    try {
      const res = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId }),
      });
      const order = await res.json();
      if (!res.ok) throw new Error(order?.error ?? "Couldn't start checkout");
      await loadCheckoutScript();

      const rzp = new window.Razorpay!({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        order_id: order.orderId,
        name: "MiResumeBuilder",
        description: order.name,
        prefill: order.prefill,
        theme: { color: "#4f46e5" },
        handler: async (response: RazorpayResponse) => {
          const verify = await fetch("/api/billing/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response),
          });
          if (verify.ok) {
            track("checkout_succeeded", { product: productId });
            setMessage({ kind: "ok", text: "Payment successful — your credits are ready." });
          } else {
            track("checkout_failed", { product: productId, stage: "verify" });
            setMessage({
              kind: "error",
              text: "Payment received but not yet confirmed. It usually completes within a minute; contact us if credits don't appear.",
            });
          }
          setBusy(false);
        },
        modal: { ondismiss: () => setBusy(false) },
      });
      rzp.open();
    } catch (err) {
      track("checkout_failed", { product: productId, stage: "start" });
      setMessage({ kind: "error", text: err instanceof Error ? err.message : "Checkout failed" });
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <button type="button" onClick={buy} disabled={busy} className={base}>
        {busy ? "Opening checkout…" : label}
      </button>
      {message ? (
        <p role="status" className={`text-xs ${message.kind === "ok" ? "text-emerald-700" : "text-red-600"}`}>
          {message.text}
        </p>
      ) : null}
    </div>
  );
}
