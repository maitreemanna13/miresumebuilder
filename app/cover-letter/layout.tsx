import type { Metadata } from "next";
import { NO_INDEX } from "@/lib/seo";

// Like /build, the editor has no content of its own to index.
export const metadata: Metadata = {
  title: "Cover Letter Editor",
  robots: NO_INDEX,
  alternates: { canonical: "/cover-letter" },
};

export default function CoverLetterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
