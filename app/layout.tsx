import type { Metadata } from "next";
import { Inter, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { SessionProvider } from "next-auth/react";
import GoatCounter from "@/components/GoatCounter";
import "./globals.css";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

// Self-hosted by next/font at build time: no request to Google from the
// visitor's browser. Families are wired to tokens in globals.css.
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" });
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

// Runs before first paint so the page never flashes the wrong theme.
// "theme" in localStorage is "light" | "dark"; absent = follow the system.
const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("theme");var d=t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;


export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Free AI Resume Builder & ATS Checker`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "resume builder",
    "free resume builder",
    "AI resume builder",
    "ATS-friendly resume",
    "resume templates",
    "CV maker",
    "online resume maker",
    "ATS resume checker",
    "resume for freshers",
    "resume format India",
  ],
  // No site-wide canonical: every child page would inherit it and claim to
  // be a copy of the homepage. Each page sets its own (see lib/seo.ts).
  // Google Search Console: set GOOGLE_SITE_VERIFICATION to the token from
  // the "HTML tag" method (only the content="…" value).
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Free AI Resume Builder & ATS Checker`,
    description: SITE_DESCRIPTION,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Free AI Resume Builder & ATS Checker`,
    description: SITE_DESCRIPTION,
  },
  // No site-wide robots tag: pages are indexable by default, private pages
  // set NO_INDEX (lib/seo.ts), and a layout-level "index, follow" would sit
  // next to the noindex Next adds to 404 pages and contradict it.
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // The theme script adds "dark" before React hydrates.
      suppressHydrationWarning
      className={`${inter.variable} ${jakarta.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        {/* Static string, not user input. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <meta name="theme-color" content="#fff9fb" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#19151d" media="(prefers-color-scheme: dark)" />
      </head>
      <body className="flex min-h-full flex-col bg-page text-ink">
        <SessionProvider>{children}</SessionProvider>
        <GoatCounter />
      </body>
    </html>
  );
}
