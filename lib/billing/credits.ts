import "server-only";
import { createHash } from "node:crypto";
import type { NextRequest } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { FREE_DAILY_CREDITS } from "./plans";

export type CreditSource = "free" | "plan" | "pack";

export interface Requester {
  userId: string | null;
  usageKey: string;
}

export type ConsumeResult =
  | { ok: true; source: CreditSource; cost: number }
  | { ok: false; reason: "limit" | "unavailable" };

function utcDay(date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

function clientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

/**
 * Identifies who an AI request should be billed to. Anonymous visitors are
 * keyed by a salted hash of their IP — the raw IP is never stored.
 */
export function getRequester(request: NextRequest, userId: string | null | undefined): Requester {
  if (userId) return { userId, usageKey: `u:${userId}` };
  const salt = process.env.AUTH_SECRET ?? "";
  const hash = createHash("sha256").update(`${salt}:${clientIp(request)}`).digest("hex").slice(0, 32);
  return { userId: null, usageKey: `ip:${hash}` };
}

function freeLimit(requester: Requester): number {
  return requester.userId ? FREE_DAILY_CREDITS.signedIn : FREE_DAILY_CREDITS.anonymous;
}

/** Atomically takes `cost` from today's free allowance; false if it won't fit. */
async function consumeFree(requester: Requester, cost: number): Promise<boolean> {
  const limit = freeLimit(requester);
  if (cost > limit) return false;
  // Single statement so two concurrent requests can't both squeeze under
  // the limit: the conflict branch only updates (and only RETURNs a row)
  // when the new total still fits.
  const rows = await prisma.$queryRaw<{ count: number }[]>`
    INSERT INTO "AiUsage" ("key", "day", "count")
    VALUES (${requester.usageKey}, ${utcDay()}, ${cost})
    ON CONFLICT ("key", "day") DO UPDATE
      SET "count" = "AiUsage"."count" + ${cost}
      WHERE "AiUsage"."count" + ${cost} <= ${limit}
    RETURNING "count"`;
  return rows.length > 0;
}

/**
 * Spends credits for one AI action: today's free allowance first, then an
 * active 30-day plan, then the never-expiring pack balance. Fails closed —
 * if the database is unreachable, the AI call is refused rather than run
 * unmetered.
 */
export async function consumeCredits(requester: Requester, cost: number): Promise<ConsumeResult> {
  try {
    if (await consumeFree(requester, cost)) return { ok: true, source: "free", cost };
    if (!requester.userId) return { ok: false, reason: "limit" };

    const plan = await prisma.user.updateMany({
      where: {
        id: requester.userId,
        planExpiresAt: { gt: new Date() },
        planCreditsRemaining: { gte: cost },
      },
      data: { planCreditsRemaining: { decrement: cost } },
    });
    if (plan.count === 1) return { ok: true, source: "plan", cost };

    const pack = await prisma.user.updateMany({
      where: { id: requester.userId, creditBalance: { gte: cost } },
      data: { creditBalance: { decrement: cost } },
    });
    if (pack.count === 1) return { ok: true, source: "pack", cost };

    return { ok: false, reason: "limit" };
  } catch (err) {
    console.error("Credit check failed:", err);
    return { ok: false, reason: "unavailable" };
  }
}

/** Gives credits back when the AI call itself failed — users never pay for errors. */
export async function refundCredits(
  requester: Requester,
  spent: { source: CreditSource; cost: number }
): Promise<void> {
  try {
    if (spent.source === "free") {
      await prisma.aiUsage.updateMany({
        where: { key: requester.usageKey, day: utcDay(), count: { gte: spent.cost } },
        data: { count: { decrement: spent.cost } },
      });
    } else if (requester.userId) {
      await prisma.user.update({
        where: { id: requester.userId },
        data:
          spent.source === "plan"
            ? { planCreditsRemaining: { increment: spent.cost } }
            : { creditBalance: { increment: spent.cost } },
      });
    }
  } catch (err) {
    console.error("Credit refund failed:", err);
  }
}

export interface CreditStatus {
  signedIn: boolean;
  freeRemainingToday: number;
  freeDailyLimit: number;
  planId: string | null;
  planExpiresAt: string | null;
  planCreditsRemaining: number;
  creditBalance: number;
}

export async function getCreditStatus(requester: Requester): Promise<CreditStatus> {
  const limit = freeLimit(requester);
  const [usage, user] = await Promise.all([
    prisma.aiUsage.findUnique({ where: { key_day: { key: requester.usageKey, day: utcDay() } } }),
    requester.userId
      ? prisma.user.findUnique({
          where: { id: requester.userId },
          select: { planId: true, planExpiresAt: true, planCreditsRemaining: true, creditBalance: true },
        })
      : null,
  ]);
  const planActive = !!user?.planExpiresAt && user.planExpiresAt > new Date();
  return {
    signedIn: !!requester.userId,
    freeRemainingToday: Math.max(0, limit - (usage?.count ?? 0)),
    freeDailyLimit: limit,
    planId: planActive ? (user?.planId ?? null) : null,
    planExpiresAt: planActive ? (user?.planExpiresAt?.toISOString() ?? null) : null,
    planCreditsRemaining: planActive ? (user?.planCreditsRemaining ?? 0) : 0,
    creditBalance: user?.creditBalance ?? 0,
  };
}

export function creditLimitMessage(requester: Requester): string {
  return requester.userId
    ? "You've used today's free AI credits. They reset at midnight UTC — or get more from ₹10 on the Pricing page."
    : `You've used today's ${FREE_DAILY_CREDITS.anonymous} free AI credits. Sign in for ${FREE_DAILY_CREDITS.signedIn} free credits a day.`;
}
