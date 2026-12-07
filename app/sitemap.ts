import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { RESUME_EXAMPLES } from "@/lib/content/resumeExamples";
import { GUIDES } from "@/lib/content/guides";

// When each page's content last changed in a way that matters to a reader.
// lastmod is only useful to Google while it stays accurate, so these are real
// dates rather than the build time (which would mark every page as changed on
// every deploy). Bump a page's date when its content changes significantly.
const UPDATED: Record<string, string> = {
  "": "2026-12-07",
  "/resume-builder": "2026-12-04",
  "/ats-resume-checker": "2026-12-04",
  "/resume-keyword-checker": "2026-12-04",
  "/resume-templates": "2026-12-07",
  "/resume-for-freshers": "2026-12-04",
  "/professional-resume-builder": "2026-12-04",
  "/executive-resume-builder": "2026-12-04",
  "/upload": "2026-12-04",
  "/pricing": "2026-12-06",
  "/resume-examples": "2026-12-07",
  "/career-guides": "2026-12-07",
  "/faq": "2026-12-04",
  "/about": "2026-12-04",
  "/contact": "2026-12-04",
  "/privacy": "2026-12-04",
  "/terms": "2026-12-04",
  "/refund-policy": "2026-12-04",
};
// Every example page gained level labels, career-stage advice and FAQs on
// this date; examples published later use their own date.
const EXAMPLE_PAGES_UPDATED = "2026-12-06";

const day = (iso: string) => new Date(`${iso}T00:00:00Z`);
const later = (a: string, b: string) => (a > b ? a : b);

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly",
    updated = UPDATED[path]
  ) => ({ url: `${SITE_URL}${path}`, ...(updated ? { lastModified: day(updated) } : {}), changeFrequency, priority });

  return [
    page("", 1),
    page("/resume-builder", 0.9),
    page("/ats-resume-checker", 0.9),
    page("/resume-keyword-checker", 0.8),
    page("/resume-templates", 0.8),
    page("/resume-for-freshers", 0.8),
    page("/professional-resume-builder", 0.7),
    page("/executive-resume-builder", 0.7),
    page("/upload", 0.8),
    page("/pricing", 0.7),
    page("/resume-examples", 0.8, "weekly"),
    ...RESUME_EXAMPLES.map((e) =>
      page(`/resume-examples/${e.slug}`, 0.7, "monthly", later(e.added ?? EXAMPLE_PAGES_UPDATED, EXAMPLE_PAGES_UPDATED))
    ),
    page("/career-guides", 0.7, "weekly"),
    ...GUIDES.map((g) => page(`/career-guides/${g.slug}`, 0.6, "monthly", g.updated)),
    page("/faq", 0.4, "yearly"),
    page("/about", 0.3, "yearly"),
    page("/contact", 0.3, "yearly"),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
    page("/refund-policy", 0.2, "yearly"),
  ];
}
