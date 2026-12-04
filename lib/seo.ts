import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";

// Next merges metadata shallowly: a page that sets `openGraph` replaces the
// root layout's object entirely. Building every page's metadata here keeps
// canonical, Open Graph and Twitter in step and never drops siteName/locale.

const SHARED_OG = { siteName: SITE_NAME, locale: "en_IN" } as const;

// app/opengraph-image.tsx. Pages that set their own openGraph replace the
// layout's, which would otherwise drop the image from their share cards.
const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${SITE_NAME} — professional resume builder with an ATS checker and AI writing help`,
};

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  socialTitle,
}: {
  /** Used with the layout's "%s | MiResumeBuilder" template. */
  title: string;
  description: string;
  /** Canonical path, e.g. "/resume-builder". */
  path: string;
  type?: "website" | "article";
  /** Title for social cards, if it should differ from the page title. */
  socialTitle?: string;
}): Metadata {
  const shareTitle = socialTitle ?? `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...SHARED_OG, type, url: absoluteUrl(path), title: shareTitle, description, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [OG_IMAGE.url] },
  };
}

/** For pages that must not appear in search results (editor, sign-in, admin). */
export const NO_INDEX: Metadata["robots"] = { index: false, follow: true };

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
