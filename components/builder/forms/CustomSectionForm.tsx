"use client";

import { useResumeStore } from "@/store/resumeStore";
import type { CustomItem } from "@/lib/schema/resume";
import { SortableItemList } from "./SortableItemList";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";

function newItem(): CustomItem {
  return { id: crypto.randomUUID(), title: "", subtitle: "", date: "", bullets: [] };
}

export function CustomSectionForm() {
  const section = useResumeStore((s) => s.resume.customSection);
  const updateResume = useResumeStore((s) => s.updateResume);

  function setItems(update: (items: CustomItem[]) => CustomItem[]) {
    updateResume((draft) => ({ ...draft, customSection: { ...draft.customSection, items: update(draft.customSection.items) } }));
  }

  function updateItem(id: string, patch: Partial<CustomItem>) {
    setItems((items) => items.map((i) => (i.id === id ? { ...i, ...patch } : i)));
  }

  return (
    <div className="flex flex-col gap-4">
      <Field label="Section title">
        <Input
          value={section.title}
          maxLength={60}
          onChange={(e) =>
            updateResume((draft) => ({ ...draft, customSection: { ...draft.customSection, title: e.target.value } }))
          }
          placeholder="e.g. Volunteering, Publications, Interests"
        />
      </Field>
      <SortableItemList
        items={section.items}
        addLabel="Add item"
        onAdd={() => setItems((items) => [...items, newItem()])}
        onRemove={(id) => setItems((items) => items.filter((i) => i.id !== id))}
        onReorder={(items) => setItems(() => items)}
        renderItem={(item) => (
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-1 gap-3 @sm:grid-cols-2">
              <Field label="Title">
                <Input value={item.title} onChange={(e) => updateItem(item.id, { title: e.target.value })} placeholder="e.g. Mentor" />
              </Field>
              <Field label="Organisation or detail">
                <Input value={item.subtitle ?? ""} onChange={(e) => updateItem(item.id, { subtitle: e.target.value })} />
              </Field>
              <Field label="Date">
                <Input value={item.date ?? ""} onChange={(e) => updateItem(item.id, { date: e.target.value })} placeholder="e.g. 2023 – Present" />
              </Field>
            </div>
            <Field label="Details (one bullet per line)">
              <Textarea
                rows={3}
                value={item.bullets.join("\n")}
                onChange={(e) => updateItem(item.id, { bullets: e.target.value.split("\n") })}
              />
            </Field>
          </div>
        )}
      />
    </div>
  );
}
