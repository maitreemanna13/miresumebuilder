import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // The editor, sign-in and admin pages carry a noindex tag instead of
      // a Disallow rule: a crawler has to fetch a page to see noindex, and a
      // disallowed URL can still be indexed from links. The API isn't content.
      disallow: ["/api/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
