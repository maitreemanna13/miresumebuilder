"use client";

import {
  LAYOUT_LABELS,
  LEVEL_LABELS,
  PROFESSION_LABELS,
  getTemplateMeta,
  isAtsSafe,
  type Layout,
  type Level,
  type Profession,
} from "@/templates/catalog";
import type { ResumeTemplate } from "@/templates/types";

export interface TemplateFilterState {
  profession: Profession | "all";
  level: Level | "all";
  layout: Layout | "all";
  photo: "any" | "with" | "without";
  atsSafeOnly: boolean;
}

export const DEFAULT_TEMPLATE_FILTERS: TemplateFilterState = {
  profession: "all",
  level: "all",
  layout: "all",
  photo: "any",
  atsSafeOnly: false,
};

export function filterTemplates(templates: ResumeTemplate[], f: TemplateFilterState): ResumeTemplate[] {
  return templates.filter((t) => {
    const m = getTemplateMeta(t.id);
    if (f.profession !== "all" && !m.professions.includes(f.profession)) return false;
    if (f.level !== "all" && !m.levels.includes(f.level)) return false;
    if (f.layout !== "all" && m.layout !== f.layout) return false;
    if (f.photo === "with" && !m.photo) return false;
    if (f.photo === "without" && m.photo) return false;
    if (f.atsSafeOnly && !isAtsSafe(t.id)) return false;
    return true;
  });
}

function Select<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <label className="flex flex-col gap-1 text-xs font-medium text-zinc-600">
      {label}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="rounded-md border border-zinc-300 bg-white px-2 py-1.5 text-sm text-zinc-800 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function entries<K extends string>(labels: Record<K, string>, allLabel: string) {
  return [
    { value: "all" as K | "all", label: allLabel },
    ...(Object.entries(labels) as [K, string][]).map(([value, label]) => ({
      value: value as K | "all",
      label,
    })),
  ];
}

export function TemplateFilters({
  value,
  onChange,
  resultCount,
  compact = false,
}: {
  value: TemplateFilterState;
  onChange: (next: TemplateFilterState) => void;
  resultCount: number;
  compact?: boolean;
}) {
  const set = <K extends keyof TemplateFilterState>(key: K, v: TemplateFilterState[K]) =>
    onChange({ ...value, [key]: v });
  const isFiltered = JSON.stringify(value) !== JSON.stringify(DEFAULT_TEMPLATE_FILTERS);

  return (
    <div className="flex w-full flex-col gap-3">
      <div className={`grid gap-3 ${compact ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-4"}`}>
        <Select
          label="Profession"
          value={value.profession}
          options={entries(PROFESSION_LABELS, "All professions")}
          onChange={(v) => set("profession", v)}
        />
        <Select
          label="Experience level"
          value={value.level}
          options={entries(LEVEL_LABELS, "All levels")}
          onChange={(v) => set("level", v)}
        />
        <Select
          label="Layout"
          value={value.layout}
          options={entries(LAYOUT_LABELS, "Any layout")}
          onChange={(v) => set("layout", v)}
        />
        <Select
          label="Photo"
          value={value.photo}
          options={[
            { value: "any", label: "With or without" },
            { value: "with", label: "With photo" },
            { value: "without", label: "No photo" },
          ]}
          onChange={(v) => set("photo", v)}
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-600">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={value.atsSafeOnly}
            onChange={(e) => set("atsSafeOnly", e.target.checked)}
            className="h-4 w-4 rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500"
          />
          Only ATS-safe layouts (single column, no photo)
        </label>
        <span aria-live="polite">
          {resultCount} template{resultCount === 1 ? "" : "s"}
          {isFiltered ? (
            <button
              type="button"
              onClick={() => onChange(DEFAULT_TEMPLATE_FILTERS)}
              className="ml-2 font-medium text-indigo-600 hover:text-indigo-700"
            >
              Clear filters
            </button>
          ) : null}
        </span>
      </div>
    </div>
  );
}

export function AtsBadge({ templateId }: { templateId: string }) {
  if (!isAtsSafe(templateId)) return null;
  return (
    <span
      title="Single-column, photo-free layout — the easiest for Applicant Tracking Systems to read"
      className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-700 ring-1 ring-emerald-200"
    >
      ATS-safe
    </span>
  );
}
