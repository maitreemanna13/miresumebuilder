"use client";

import { useResumeStore } from "@/store/resumeStore";
import type { LanguageEntry } from "@/lib/schema/resume";
import { SortableItemList } from "./SortableItemList";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";

const PROFICIENCY_SUGGESTIONS = ["Native", "Fluent", "Professional", "Conversational", "Basic"];

function newLanguage(): LanguageEntry {
  return { id: crypto.randomUUID(), name: "", proficiency: "" };
}

export function LanguagesForm() {
  const languages = useResumeStore((s) => s.resume.languages);
  const updateResume = useResumeStore((s) => s.updateResume);

  function updateEntry(id: string, patch: Partial<LanguageEntry>) {
    updateResume((draft) => ({
      ...draft,
      languages: draft.languages.map((l) => (l.id === id ? { ...l, ...patch } : l)),
    }));
  }

  return (
    <>
      <datalist id="language-proficiency">
        {PROFICIENCY_SUGGESTIONS.map((p) => (
          <option key={p} value={p} />
        ))}
      </datalist>
      <SortableItemList
        items={languages}
        addLabel="Add language"
        onAdd={() => updateResume((draft) => ({ ...draft, languages: [...draft.languages, newLanguage()] }))}
        onRemove={(id) => updateResume((draft) => ({ ...draft, languages: draft.languages.filter((l) => l.id !== id) }))}
        onReorder={(items) => updateResume((draft) => ({ ...draft, languages: items }))}
        renderItem={(entry) => (
          <div className="grid grid-cols-1 gap-3 @sm:grid-cols-2">
            <Field label="Language">
              <Input value={entry.name} onChange={(e) => updateEntry(entry.id, { name: e.target.value })} placeholder="e.g. Hindi" />
            </Field>
            <Field label="Proficiency">
              <Input
                list="language-proficiency"
                value={entry.proficiency ?? ""}
                onChange={(e) => updateEntry(entry.id, { proficiency: e.target.value })}
                placeholder="e.g. Fluent"
              />
            </Field>
          </div>
        )}
      />
    </>
  );
}
