import type { ReactNode } from "react";
import type { Resume } from "@/lib/schema/resume";
import type { RefineUpdates } from "@/lib/ai/refine";

const FIELD_LABELS: Record<keyof RefineUpdates, string> = {
  summary: "Summary",
  experience: "Experience",
  education: "Education",
  skills: "Skills",
  projects: "Projects",
};

function findById<T extends { id: string }>(items: T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}

function Lines({ value }: { value: string | string[] }) {
  if (typeof value === "string") return <p className="whitespace-pre-line">{value || "—"}</p>;
  const lines = value.filter((l) => l.trim());
  if (lines.length === 0) return <p>—</p>;
  return (
    <ul className="list-disc space-y-1 pl-4">
      {lines.map((l, i) => (
        <li key={i}>{l}</li>
      ))}
    </ul>
  );
}

/** Original and suggestion side by side when there's room, stacked when narrow. */
function BeforeAfter({ title, before, after }: { title?: string | null; before: string | string[]; after: string | string[] }) {
  return (
    <div className="@container">
      {title ? <p className="mb-1.5 text-xs font-medium text-zinc-500">{title}</p> : null}
      <div className="grid grid-cols-1 gap-2 @sm:grid-cols-2">
        <div className="rounded-md bg-surface-2 p-2.5 text-zinc-600">
          <p className="mb-1 font-display text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Original</p>
          <Lines value={before} />
        </div>
        <div className="rounded-md bg-blush p-2.5 text-ink">
          <p className="mb-1 font-display text-[10px] font-semibold uppercase tracking-wider text-accent-ink">Suggested</p>
          <Lines value={after} />
        </div>
      </div>
    </div>
  );
}

function Card({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 rounded-md border border-zinc-200 p-3 text-sm">
      <p className="font-medium text-zinc-700">{label}</p>
      {children}
    </div>
  );
}

export function DiffField({
  field,
  before,
  after,
}: {
  field: keyof RefineUpdates;
  before: Resume;
  after: RefineUpdates;
}) {
  if (field === "summary") {
    if (after.summary === undefined) return null;
    return (
      <Card label={FIELD_LABELS.summary}>
        <BeforeAfter before={before.summary} after={after.summary} />
      </Card>
    );
  }

  if (field === "skills") {
    if (!after.skills?.length) return null;
    return (
      <Card label={FIELD_LABELS.skills}>
        {after.skills.map((patch) => {
          const old = findById(before.skills, patch.id);
          return (
            <BeforeAfter
              key={patch.id}
              before={old ? `${old.label}: ${old.items.join(", ")}` : ""}
              after={`${patch.label}: ${patch.items.join(", ")}`}
            />
          );
        })}
      </Card>
    );
  }

  if (field === "experience") {
    if (!after.experience?.length) return null;
    return (
      <Card label={FIELD_LABELS.experience}>
        {after.experience.flatMap((patch) => {
          const old = findById(before.experience, patch.id);
          const roleTitle = old ? `${old.role}${old.company ? ` at ${old.company}` : ""}` : null;
          const blocks: ReactNode[] = [];
          if (patch.bullets) {
            blocks.push(<BeforeAfter key={patch.id} title={roleTitle} before={old?.bullets ?? []} after={patch.bullets} />);
          }
          for (const pp of patch.projects ?? []) {
            const oldProject = old ? findById(old.projects, pp.id) : undefined;
            const projectName = oldProject?.name || oldProject?.client || "Project";
            blocks.push(
              <BeforeAfter
                key={`${patch.id}-${pp.id}`}
                title={`${roleTitle ? `${roleTitle} · ` : ""}${projectName}`}
                before={oldProject?.bullets ?? []}
                after={pp.bullets}
              />
            );
          }
          return blocks;
        })}
      </Card>
    );
  }

  if (field === "education") {
    if (!after.education?.length) return null;
    return (
      <Card label={FIELD_LABELS.education}>
        {after.education.map((patch) => {
          const old = findById(before.education, patch.id);
          const title = old ? `${old.degree}${old.institution ? ` — ${old.institution}` : ""}` : null;
          return <BeforeAfter key={patch.id} title={title} before={old?.bullets ?? []} after={patch.bullets} />;
        })}
      </Card>
    );
  }

  if (!after.projects?.length) return null;
  return (
    <Card label={FIELD_LABELS.projects}>
      {after.projects.map((patch) => {
        const old = findById(before.projects, patch.id);
        return (
          <div key={patch.id} className="flex flex-col gap-2">
            {patch.description !== undefined ? (
              <BeforeAfter title={old?.name} before={old?.description ?? ""} after={patch.description} />
            ) : null}
            <BeforeAfter title={patch.description === undefined ? old?.name : null} before={old?.bullets ?? []} after={patch.bullets} />
          </div>
        );
      })}
    </Card>
  );
}
