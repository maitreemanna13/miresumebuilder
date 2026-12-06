"use client";

import { useEffect, useId, useState } from "react";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { CharCount } from "@/components/ui/CharCount";
import { PENDING_JD_KEY } from "@/components/ats/JobMatchView";

// A job description handed over from the keyword matcher opens this form
// pre-filled. Read without removing (initialisers may run twice in dev);
// it's cleared once the user submits or cancels.
function pendingJobDescription(): string {
  if (typeof window === "undefined") return "";
  return sessionStorage.getItem(PENDING_JD_KEY) ?? "";
}

const MAX_JOB_DESCRIPTION_LENGTH = 8000;

export function TailorToJobForm({
  onSubmit,
  disabled,
}: {
  onSubmit: (instruction: string, jobDescription: string) => void;
  disabled: boolean;
}) {
  const [expanded, setExpanded] = useState(() => !!pendingJobDescription());
  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [jobDescription, setJobDescription] = useState(pendingJobDescription);
  const countId = useId();

  // The assistant panel can already be on screen when the keyword matcher
  // hands over a job description, so also pick it up when asked to open.
  useEffect(() => {
    const onOpen = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== "ai") return;
      const pending = pendingJobDescription();
      if (!pending) return;
      setJobDescription(pending);
      setExpanded(true);
    };
    window.addEventListener("builder:open-section", onOpen);
    return () => window.removeEventListener("builder:open-section", onOpen);
  }, []);

  function handleSubmit() {
    const trimmed = jobDescription.trim();
    if (!trimmed || disabled) return;

    const title = jobTitle.trim();
    const companyName = company.trim();
    const instruction =
      title || companyName
        ? `Tailor resume for ${title || "this role"}${companyName ? ` at ${companyName}` : ""}`
        : "Tailor resume for pasted job description";

    sessionStorage.removeItem(PENDING_JD_KEY);
    onSubmit(instruction, trimmed);
    setJobTitle("");
    setCompany("");
    setJobDescription("");
    setExpanded(false);
  }

  if (!expanded) {
    return (
      <button
        type="button"
        onClick={() => setExpanded(true)}
        className="self-start text-sm font-medium text-indigo-600 hover:text-indigo-700"
      >
        Tailor to a job posting
      </button>
    );
  }

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-zinc-200 bg-zinc-50 p-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-zinc-700">Tailor to a job posting</p>
        <button
          type="button"
          onClick={() => {
            sessionStorage.removeItem(PENDING_JD_KEY);
            setExpanded(false);
          }}
          className="text-xs text-zinc-500 hover:text-zinc-700"
        >
          Cancel
        </button>
      </div>

      <div className="flex gap-2">
        <Field label="Job title (optional)">
          <Input
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            placeholder="Senior Backend Engineer"
          />
        </Field>
        <Field label="Company (optional)">
          <Input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Acme Corp"
          />
        </Field>
      </div>

      <Field label="Job description">
        <Textarea
          rows={8}
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          maxLength={MAX_JOB_DESCRIPTION_LENGTH}
          aria-describedby={countId}
          placeholder="Paste the full job description here..."
        />
        <CharCount id={countId} length={jobDescription.length} max={MAX_JOB_DESCRIPTION_LENGTH} />
      </Field>

      <button
        type="button"
        onClick={handleSubmit}
        disabled={disabled || !jobDescription.trim() || jobDescription.length > MAX_JOB_DESCRIPTION_LENGTH}
        className="self-end rounded-md bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700 disabled:opacity-50"
      >
        Tailor resume (1 credit)
      </button>
    </div>
  );
}
