import type { Metadata } from "next";
import { Suspense } from "react";
import { LandingPage } from "@/components/seo/LandingPage";
import { RESUME_KEYWORD_CHECKER as content } from "@/lib/content/landingPages";
import { pageMetadata } from "@/lib/seo";
import { ResumeCheckerClient } from "@/app/ats-resume-checker/ResumeCheckerClient";

export const metadata: Metadata = pageMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: content.path,
});

// The tool comes first; the explanation below is for readers and search.
export default function Page() {
  return (
    <LandingPage content={content}>
      <Suspense fallback={<p className="py-16 text-center text-sm text-muted">Loading…</p>}>
        <ResumeCheckerClient jobOnly />
      </Suspense>
    </LandingPage>
  );
}
