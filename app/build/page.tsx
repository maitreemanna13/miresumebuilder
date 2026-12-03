"use client";

import { useResumeStore } from "@/store/resumeStore";
import { BuilderShell } from "@/components/builder/BuilderShell";

export default function BuildPage() {
  const hasHydrated = useResumeStore((s) => s.hasHydrated);

  if (!hasHydrated) {
    return <div className="p-8 text-sm text-zinc-500">Loading…</div>;
  }

  return (
    <div className="flex h-dvh flex-col bg-page">
      <BuilderShell />
    </div>
  );
}
