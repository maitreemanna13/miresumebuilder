import { NextRequest, NextResponse } from "next/server";
import { verifyWebhookSignature } from "@/lib/billing/razorpay";
import { fulfilOrder } from "@/lib/billing/fulfil";

export const runtime = "nodejs";

// Razorpay -> server notification. Configure in the Razorpay dashboard with
// event "payment.captured" and the same secret as RAZORPAY_WEBHOOK_SECRET.
export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-razorpay-signature") ?? "";
  if (!verifyWebhookSignature(rawBody, signature)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  let event: {
    event?: string;
    payload?: { payment?: { entity?: { id?: string; order_id?: string; amount?: number } } };
  };
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (event.event === "payment.captured") {
    const entity = event.payload?.payment?.entity;
    if (entity?.id && entity.order_id) {
      const result = await fulfilOrder({
        orderId: entity.order_id,
        paymentId: entity.id,
        amountPaise: entity.amount,
      });
      if (result === "amount_mismatch") {
        console.error("Webhook amount mismatch for order", entity.order_id);
      }
    }
  }
  // Always 200 for a correctly signed event so Razorpay doesn't retry
  // events we intentionally ignore.
  return NextResponse.json({ ok: true });
}
