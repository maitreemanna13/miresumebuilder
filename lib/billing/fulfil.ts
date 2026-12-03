import "server-only";
import { prisma } from "@/lib/db/prisma";
import { PRODUCTS, isProductId } from "./plans";

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Marks an order paid and grants what was bought — exactly once. Both the
 * browser callback (/api/billing/verify) and the Razorpay webhook call this,
 * in either order and possibly concurrently; only the call that flips the
 * row from "created" to "paid" grants anything.
 */
export async function fulfilOrder(params: {
  orderId: string;
  paymentId: string;
  amountPaise?: number;
}): Promise<"fulfilled" | "already" | "not_found" | "amount_mismatch"> {
  return prisma.$transaction(async (tx) => {
    const payment = await tx.payment.findUnique({ where: { providerOrderId: params.orderId } });
    if (!payment) return "not_found";
    if (payment.status === "paid") return "already";
    if (params.amountPaise !== undefined && params.amountPaise !== payment.amountPaise) {
      return "amount_mismatch";
    }

    const flipped = await tx.payment.updateMany({
      where: { id: payment.id, status: "created" },
      data: { status: "paid", paidAt: new Date(), providerPaymentId: params.paymentId },
    });
    if (flipped.count !== 1) return "already";

    if (!isProductId(payment.productId)) return "fulfilled";
    const product = PRODUCTS[payment.productId];

    if (product.kind === "one-time") {
      await tx.user.update({
        where: { id: payment.userId },
        data: { creditBalance: { increment: product.credits } },
      });
    } else {
      const user = await tx.user.findUniqueOrThrow({
        where: { id: payment.userId },
        select: { planExpiresAt: true, planCreditsRemaining: true },
      });
      const now = Date.now();
      const active = user.planExpiresAt && user.planExpiresAt.getTime() > now;
      // Buying again while a pass is active extends it and carries unused
      // credits over, rather than silently discarding what was paid for.
      const base = active ? user.planExpiresAt!.getTime() : now;
      await tx.user.update({
        where: { id: payment.userId },
        data: {
          planId: product.id,
          planExpiresAt: new Date(base + (product.durationDays ?? 30) * DAY_MS),
          planCreditsRemaining: (active ? user.planCreditsRemaining : 0) + product.credits,
        },
      });
    }
    return "fulfilled";
  });
}
