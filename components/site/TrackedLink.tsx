"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { track, type FunnelEvent } from "@/lib/analytics";

type Props = ComponentProps<typeof Link> & {
  event: { name: FunnelEvent; props?: Record<string, string | number | boolean> };
};

/** A Link that records a funnel event on click — usable from server components. */
export function TrackedLink({ event, onClick, ...rest }: Props) {
  return (
    <Link
      {...rest}
      onClick={(e) => {
        track(event.name, event.props);
        onClick?.(e);
      }}
    />
  );
}
