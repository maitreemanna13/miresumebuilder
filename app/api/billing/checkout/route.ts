import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/db/prisma";
import { PRODUCTS, isProductId } from "@/lib/billing/plans";
import { createOrder, paymentsEnabled, publicKeyId } from "@/lib/billing/razorpay";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (!paymentsEnabled()) {
    return NextResponse.json(
      { error: "Payments are not open yet. All core features remain free in the meantime." },
      { status: 503 }
    );
  }

  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in to purchase." }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as { productId?: unknown } | null;
  if (!isProductId(body?.productId)) {
    return NextResponse.json({ error: "Unknown product" }, { status: 400 });
  }
  // Price comes from the server catalog only — never from the request.
  const product = PRODUCTS[body.productId];

  try {
    const order = await createOrder({
      amountPaise: product.pricePaise,
      receipt: `${product.id}-${Date.now()}`,
      notes: { userId: session.user.id, productId: product.id },
    });
    await prisma.payment.create({
      data: {
        userId: session.user.id,
        productId: product.id,
        amountPaise: product.pricePaise,
        providerOrderId: order.id,
      },
    });
    return NextResponse.json({
      keyId: publicKeyId(),
      orderId: order.id,
      amount: product.pricePaise,
      currency: "INR",
      name: product.name,
      prefill: { email: session.user.email ?? undefined, name: session.user.name ?? undefined },
    });
  } catch (err) {
    console.error("Checkout failed:", err);
    return NextResponse.json({ error: "Couldn't start checkout. Please try again." }, { status: 502 });
  }
}
