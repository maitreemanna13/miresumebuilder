import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/db/prisma";
import { paymentsEnabled, verifyCheckoutSignature } from "@/lib/billing/razorpay";
import { fulfilOrder } from "@/lib/billing/fulfil";

export const runtime = "nodejs";

// Called by the browser after Razorpay Checkout succeeds. The webhook is the
// backstop if the user closes the tab before this runs.
export async function POST(request: NextRequest) {
  if (!paymentsEnabled()) {
    return NextResponse.json({ error: "Payments are not enabled" }, { status: 503 });
  }
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const orderId = body?.razorpay_order_id;
  const paymentId = body?.razorpay_payment_id;
  const signature = body?.razorpay_signature;
  if (typeof orderId !== "string" || typeof paymentId !== "string" || typeof signature !== "string") {
    return NextResponse.json({ error: "Invalid payment response" }, { status: 400 });
  }

  if (!verifyCheckoutSignature(orderId, paymentId, signature)) {
    return NextResponse.json({ error: "Payment signature mismatch" }, { status: 400 });
  }

  const payment = await prisma.payment.findUnique({ where: { providerOrderId: orderId } });
  if (!payment || payment.userId !== session.user.id) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  const result = await fulfilOrder({ orderId, paymentId });
  if (result === "fulfilled" || result === "already") {
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ error: "Couldn't confirm payment" }, { status: 400 });
}
