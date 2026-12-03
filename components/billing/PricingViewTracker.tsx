"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

export function PricingViewTracker({ where = "pricing_page" }: { where?: string }) {
  useEffect(() => {
    track("pricing_view", { where });
  }, [where]);
  return null;
}
