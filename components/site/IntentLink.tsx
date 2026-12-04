"use client";

import Link from "next/link";
import { useState, type ComponentProps } from "react";

/**
 * A Link that prefetches only when the visitor shows intent (hover, focus or
 * touch) instead of whenever it scrolls into view.
 *
 * Use it for links to heavy app routes such as the editor at /build, whose
 * JavaScript includes the PDF engine (about 500 KB compressed): prefetching it
 * on every page that shows a "Start building" button would make every visitor
 * download and parse it. See "Prefetching on hover" in Next's linking guide.
 */
export function IntentLink({ onMouseEnter, onFocus, onTouchStart, ...rest }: ComponentProps<typeof Link>) {
  const [active, setActive] = useState(false);
  return (
    <Link
      {...rest}
      prefetch={active ? null : false}
      onMouseEnter={(e) => {
        setActive(true);
        onMouseEnter?.(e);
      }}
      onFocus={(e) => {
        setActive(true);
        onFocus?.(e);
      }}
      onTouchStart={(e) => {
        setActive(true);
        onTouchStart?.(e);
      }}
    />
  );
}
