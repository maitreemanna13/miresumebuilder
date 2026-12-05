"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { track, type FunnelEvent } from "@/lib/analytics";
import { IntentLink } from "./IntentLink";

type Props = ComponentProps<typeof Link> & {
  event: { name: FunnelEvent; props?: Record<string, string | number | boolean> };
  /** Prefetch only on hover, focus or touch: for links to heavy routes like /build (see IntentLink). */
  prefetchOnIntent?: boolean;
};

/** A Link that records a funnel event on click — usable from server components. */
export function TrackedLink({ event, onClick, prefetchOnIntent = false, ...rest }: Props) {
  const Component = prefetchOnIntent ? IntentLink : Link;
  return (
    <Component
      {...rest}
      onClick={(e) => {
        track(event.name, event.props);
        onClick?.(e);
      }}
    />
  );
}
