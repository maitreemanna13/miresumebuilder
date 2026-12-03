import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { getCreditStatus, getRequester } from "@/lib/billing/credits";
import { paymentsEnabled } from "@/lib/billing/razorpay";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const session = await auth();
  const requester = getRequester(request, session?.user?.id);
  try {
    const status = await getCreditStatus(requester);
    return NextResponse.json(
      { ...status, paymentsEnabled: paymentsEnabled() },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("Credit status failed:", err);
    return NextResponse.json({ error: "Unavailable" }, { status: 503 });
  }
}
