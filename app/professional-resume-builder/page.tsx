import type { Metadata } from "next";
import { LandingPage } from "@/components/seo/LandingPage";
import { PROFESSIONAL_RESUME_BUILDER as content } from "@/lib/content/landingPages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: content.path,
});

export default function Page() {
  return <LandingPage content={content} />;
}
