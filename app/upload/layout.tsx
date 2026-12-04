import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Upload and Edit Your Resume Online",
  description:
    "Upload your existing PDF or Word resume and keep editing it online: pick a new template, check it for ATS readiness and improve the wording.",
  path: "/upload",
});

export default function UploadLayout({ children }: { children: React.ReactNode }) {
  return children;
}
