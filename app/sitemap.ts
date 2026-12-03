import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { RESUME_EXAMPLES } from "@/lib/content/resumeExamples";
import { GUIDES } from "@/lib/content/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly"
  ) => ({ url: `${SITE_URL}${path}`, lastModified: now, changeFrequency, priority });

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
    ...RESUME_EXAMPLES.map((e) => page(`/resume-examples/${e.slug}`, 0.7)),
    page("/career-guides", 0.7, "weekly"),
    ...GUIDES.map((g) => ({ ...page(`/career-guides/${g.slug}`, 0.6), lastModified: new Date(`${g.updated}T00:00:00Z`) })),
    page("/faq", 0.4, "yearly"),
    page("/about", 0.3, "yearly"),
    page("/contact", 0.3, "yearly"),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
    page("/refund-policy", 0.2, "yearly"),
  ];
}
