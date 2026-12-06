"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { Menu, X } from "lucide-react";
import { HomeLogo } from "@/components/brand/Wordmark";
import { ThemeToggle } from "@/components/brand/ThemeToggle";
import { track } from "@/lib/analytics";
import { IntentLink } from "@/components/site/IntentLink";

// Only features that exist are linked.
// The editors load the PDF engine, so their links prefetch only on intent
// (hover, focus, touch) rather than whenever the header is on screen.
const HEAVY_ROUTES = new Set(["/build", "/cover-letter"]);
const NAV = [
  { href: "/build", label: "Resume Builder" },
  { href: "/cover-letter", label: "Cover Letter" },
  { href: "/resume-templates", label: "Templates" },
  { href: "/ats-resume-checker", label: "ATS Checker" },
  { href: "/resume-examples", label: "Resume Examples" },
  { href: "/pricing", label: "Pricing" },
];

/** Kept for existing imports (builder, login). */
export const Logo = HomeLogo;

function isActive(pathname: string | null, href: string) {
  return pathname === href || (href !== "/" && !!pathname?.startsWith(`${href}/`));
}

export function SiteHeader() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const signInHref = `/login?callbackUrl=${encodeURIComponent(pathname || "/")}`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <HomeLogo />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => {
            const active = isActive(pathname, item.href);
            const NavLink = HEAVY_ROUTES.has(item.href) ? IntentLink : Link;
            return (
              <NavLink
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-3 py-2 font-display text-sm font-medium transition-colors ${
                  active ? "text-accent-ink" : "text-muted hover:bg-hover hover:text-ink"
                }`}
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          {session?.user ? (
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/" })}
              className="rounded-md px-3 py-2 font-display text-sm font-medium text-muted transition-colors hover:bg-hover hover:text-ink"
            >
              Sign out
            </button>
          ) : (
            <Link
              href={signInHref}
              className="rounded-md px-3 py-2 font-display text-sm font-medium text-muted transition-colors hover:bg-hover hover:text-ink"
            >
              Sign in
            </Link>
          )}
          <IntentLink
            href="/build"
            onClick={() => track("cta_click", { cta: "header_get_started" })}
            className="rounded-md bg-plum px-4 py-2 font-display text-sm font-semibold text-on-plum shadow-sm transition-colors hover:bg-plum-hover"
          >
            Get Started
          </IntentLink>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-ink hover:bg-hover"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-page px-4 pb-5 pt-2 lg:hidden">
          {NAV.map((item) => {
            const NavLink = HEAVY_ROUTES.has(item.href) ? IntentLink : Link;
            return (
              <NavLink
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className="block rounded-md px-3 py-3 font-display text-base font-medium text-ink hover:bg-hover"
              >
                {item.label}
              </NavLink>
            );
          })}
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <IntentLink
              href="/build"
              onClick={() => {
                setOpen(false);
                track("cta_click", { cta: "mobile_get_started" });
              }}
              className="rounded-md bg-plum px-4 py-3 text-center font-display text-sm font-semibold text-on-plum"
            >
              Get Started
            </IntentLink>
            {session?.user ? (
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: "/" })}
                className="rounded-md border border-line px-4 py-3 font-display text-sm font-medium text-ink"
              >
                Sign out
              </button>
            ) : (
              <Link
                href={signInHref}
                onClick={() => setOpen(false)}
                className="rounded-md border border-line px-4 py-3 text-center font-display text-sm font-medium text-ink"
              >
                Sign in
              </Link>
            )}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
