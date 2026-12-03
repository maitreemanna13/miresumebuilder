"use client";

import { useState } from "react";
import { useResumeStore } from "@/store/resumeStore";
import { TEMPLATES } from "@/templates/registry";
import {
  AtsBadge,
  DEFAULT_TEMPLATE_FILTERS,
  TemplateFilters,
  filterTemplates,
} from "@/components/templates/TemplateFilters";
import { track } from "@/lib/analytics";

export function TemplatePicker() {
  const selectedTemplateId = useResumeStore((s) => s.selectedTemplateId);
  const setSelectedTemplateId = useResumeStore((s) => s.setSelectedTemplateId);
  const [filters, setFilters] = useState(DEFAULT_TEMPLATE_FILTERS);
  const visible = filterTemplates(TEMPLATES, filters);

  return (
    <div className="flex flex-col gap-4">
      <TemplateFilters value={filters} onChange={setFilters} resultCount={visible.length} compact />
      <div className="grid grid-cols-2 gap-3">
        {visible.map((template) => {
          const isSelected = template.id === selectedTemplateId;
          return (
            <button
              key={template.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => {
                setSelectedTemplateId(template.id);
                track("template_selected", { template: template.id, from: "builder" });
              }}
              className={`flex flex-col items-start gap-1 rounded-lg border p-4 text-left transition-colors ${
                isSelected
                  ? "border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600"
                  : "border-zinc-200 hover:border-indigo-300"
              }`}
            >
              <span className="font-serif text-lg font-bold text-slate-800">{template.name}</span>
              <span className="flex items-center gap-2">
                <AtsBadge templateId={template.id} />
                {isSelected ? <span className="text-xs text-indigo-600">Selected</span> : null}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
