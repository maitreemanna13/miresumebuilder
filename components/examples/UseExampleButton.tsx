"use client";

import { useRouter } from "next/navigation";
import { useResumeStore } from "@/store/resumeStore";
import { exampleToResume, getResumeExample } from "@/lib/content/resumeExamples";
import { track } from "@/lib/analytics";

export function UseExampleButton({ slug, templateId }: { slug: string; templateId?: string }) {
  const router = useRouter();
  const replaceResume = useResumeStore((s) => s.replaceResume);
  const setSelectedTemplateId = useResumeStore((s) => s.setSelectedTemplateId);
  const currentName = useResumeStore((s) => s.resume.contact.fullName);

  function start() {
    const example = getResumeExample(slug);
    if (!example) return;
    if (
      currentName.trim() &&
      currentName !== "Your Name" &&
      !window.confirm("This replaces the resume currently saved in this browser. You can undo it in the editor. Continue?")
    ) {
      return;
    }
    replaceResume(exampleToResume(example));
    if (templateId) setSelectedTemplateId(templateId);
    track("journey_start", { journey: "example", example: slug });
    router.push("/build");
  }

  return (
    <button
      type="button"
      onClick={start}
      className="rounded-md bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
    >
      Start from this example
    </button>
  );
}
