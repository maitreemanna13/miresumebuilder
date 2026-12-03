"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { SITE_NAME } from "@/lib/site";
import { track } from "@/lib/analytics";

const NAV = [
  { href: "/choose-template", label: "Templates" },
  { href: "/resume-checker", label: "ATS Checker" },
  { href: "/resume-examples", label: "Examples" },
  { href: "/pricing", label: "Pricing" },
];

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label={`${SITE_NAME} home`}>
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
        Mi
      </span>
      <span className="text-lg font-semibold tracking-tight text-zinc-900">
        Mi<span className="text-indigo-600">Resume</span>Builder
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`rounded-md px-3 py-2 text-sm font-medium ${
                pathname === item.href ? "text-indigo-700" : "text-zinc-600 hover:text-zinc-900"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {session?.user ? (
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/" })}
              className="text-sm text-zinc-500 hover:text-indigo-700"
            >
              Sign out
            </button>
          ) : (
            <Link
              href={`/login?callbackUrl=${encodeURIComponent(pathname || "/")}`}
              className="text-sm font-medium text-zinc-600 hover:text-zinc-900"
            >
              Sign in
            </Link>
          )}
          <Link
            href="/build"
            onClick={() => track("cta_click", { cta: "header_build" })}
            className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
          >
            Build my resume
          </Link>
        </div>

        <button
          type="button"
          className="rounded-md p-2 text-zinc-700 hover:bg-zinc-100 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8}>
            {open ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-zinc-100 bg-white px-4 pb-4 md:hidden">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-md px-2 py-3 text-base font-medium text-zinc-700 hover:bg-zinc-50"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-2 flex flex-col gap-2">
            <Link
              href="/build"
              onClick={() => {
                setOpen(false);
                track("cta_click", { cta: "mobile_build" });
              }}
              className="rounded-md bg-indigo-600 px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Build my resume
            </Link>
            {session?.user ? (
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: "/" })}
                className="rounded-md border border-zinc-300 px-4 py-3 text-sm text-zinc-700"
              >
                Sign out
              </button>
            ) : (
              <Link
                href="/login?callbackUrl=/"
                onClick={() => setOpen(false)}
                className="rounded-md border border-zinc-300 px-4 py-3 text-center text-sm font-medium text-zinc-700"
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
