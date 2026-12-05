import type { Metadata } from "next";
import { Suspense } from "react";
import { LandingPage } from "@/components/seo/LandingPage";
import { RESUME_KEYWORD_CHECKER as content } from "@/lib/content/landingPages";
import { pageMetadata } from "@/lib/seo";
import { ResumeCheckerClient, ResumeCheckerFallback } from "@/app/ats-resume-checker/ResumeCheckerClient";

export const metadata: Metadata = pageMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: content.path,
});

// The tool comes first; the explanation below is for readers and search.
export default function Page() {
  return (
    <LandingPage content={content}>
      <Suspense fallback={<ResumeCheckerFallback jobOnly />}>
        <ResumeCheckerClient jobOnly />
      </Suspense>
    </LandingPage>
  );
}
