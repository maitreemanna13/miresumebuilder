import type { Metadata } from "next";
import { NO_INDEX } from "@/lib/seo";

// The editor has no content of its own to index; the public pages about it
// are /resume-builder and /resume-templates.
export const metadata: Metadata = {
  title: "Resume Editor",
  robots: NO_INDEX,
  alternates: { canonical: "/build" },
};

export default function BuildLayout({ children }: { children: React.ReactNode }) {
  return children;
}
