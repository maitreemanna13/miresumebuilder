"use client";

import { useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import dynamic from "next/dynamic";
import {
  AlignLeft,
  Award,
  BadgeCheck,
  Briefcase,
  ChevronDown,
  Eye,
  EyeOff,
  FolderGit2,
  GripVertical,
  Languages,
  GraduationCap,
  LayoutTemplate,
  ScanSearch,
  Shapes,
  Sparkles,
  User,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { SECTION_LABELS, type NavSectionId } from "./SectionNav";
import { ContactForm } from "./forms/ContactForm";
import { SummaryForm } from "./forms/SummaryForm";
import { ExperienceForm } from "./forms/ExperienceForm";
import { EducationForm } from "./forms/EducationForm";
import { SkillsForm } from "./forms/SkillsForm";
import { ProjectsForm } from "./forms/ProjectsForm";
import { CertificationsForm } from "./forms/CertificationsForm";
import { AwardsForm } from "./forms/AwardsForm";
import { LanguagesForm } from "./forms/LanguagesForm";
import { CustomSectionForm } from "./forms/CustomSectionForm";
import { TemplatePicker } from "./TemplatePicker";
import { ColorPicker } from "./ColorPicker";
import { AIPanel } from "./ai/AIPanel";
import { PreviewErrorBoundary } from "./PreviewErrorBoundary";
import { EditorToolbar } from "./EditorToolbar";
import { ExampleDraftPanel } from "./ExampleDraftPanel";
import { SectionTip } from "./SectionTip";
import { ExampleStartPrompt } from "./ExampleStartPrompt";
import { SampleValuesContext } from "@/components/ui/sampleHighlight";
import { sampleValueSet, unchangedSamples } from "@/lib/exampleDraft";
import { AtsReportView } from "@/components/ats/AtsReportView";
import { JobMatchView, PENDING_JD_KEY } from "@/components/ats/JobMatchView";
import { useResumeStore } from "@/store/resumeStore";
import { useEditorUiStore, type MobileTab } from "@/store/editorUiStore";
import { normalizeResume, type Resume, type SectionId } from "@/lib/schema/resume";

// pdfjs-dist (used inside PreviewPane) touches browser-only globals (e.g.
// DOMMatrix) at module-evaluation time, which crashes Next's server render
// if this is imported statically — even inside a "use client" component,
// the module still gets evaluated once during SSR. `ssr: false` keeps it
// out of the server bundle entirely.
const PreviewPane = dynamic(() => import("./PreviewPane").then((mod) => mod.PreviewPane), {
  ssr: false,
  loading: () => <div className="flex h-full w-full items-center justify-center text-sm text-zinc-400">Loading…</div>,
});

type EditorSectionId = Exclude<NavSectionId, "ai">;

function TemplateSection() {
  return (
    <div className="-mx-5 -mt-5">
      <ColorPicker />
      <div className="p-5">
        <TemplatePicker />
      </div>
    </div>
  );
}

function AtsSection() {
  return (
    <div className="flex flex-col gap-8">
      <AtsReportView inBuilder />
      <div>
        <h3 className="mb-3 text-base font-semibold text-zinc-900">Match to a job</h3>
        <JobMatchView
          onTailor={(jd) => {
            sessionStorage.setItem(PENDING_JD_KEY, jd);
            window.dispatchEvent(new CustomEvent("builder:open-section", { detail: "ai" }));
          }}
        />
      </div>
    </div>
  );
}

const plural = (n: number, word: string) => (n === 0 ? "Empty" : `${n} ${word}${n === 1 ? "" : "s"}`);

const SECTIONS: { id: EditorSectionId; icon: LucideIcon; Form: ComponentType; meta?: (r: Resume) => string }[] = [
  { id: "template", icon: LayoutTemplate, Form: TemplateSection },
  { id: "contact", icon: User, Form: ContactForm, meta: (r) => (r.contact.fullName.trim() ? r.contact.fullName : "Empty") },
  { id: "summary", icon: AlignLeft, Form: SummaryForm, meta: (r) => (r.summary.trim() ? `${r.summary.trim().split(/\s+/).length} words` : "Empty") },
  { id: "experience", icon: Briefcase, Form: ExperienceForm, meta: (r) => plural(r.experience.length, "role") },
  { id: "education", icon: GraduationCap, Form: EducationForm, meta: (r) => plural(r.education.length, "entry").replace("entrys", "entries") },
  { id: "skills", icon: Wrench, Form: SkillsForm, meta: (r) => plural(r.skills.length, "group") },
  { id: "projects", icon: FolderGit2, Form: ProjectsForm, meta: (r) => plural(r.projects.length, "project") },
  { id: "certifications", icon: BadgeCheck, Form: CertificationsForm, meta: (r) => plural(r.certifications.length, "certification") },
  { id: "awards", icon: Award, Form: AwardsForm, meta: (r) => plural(r.awards.length, "award") },
  { id: "languages", icon: Languages, Form: LanguagesForm, meta: (r) => plural(r.languages.length, "language") },
  {
    id: "custom",
    icon: Shapes,
    Form: CustomSectionForm,
    meta: (r) => (r.customSection.items.length ? `${r.customSection.title.trim() || "Untitled"} · ${r.customSection.items.length}` : "Empty"),
  },
  { id: "ats", icon: ScanSearch, Form: AtsSection },
];

const SECTION_IDS = SECTIONS.map((s) => s.id);

// The builder only renders after the store hydrates on the client, so
// reading the URL in the initial state is safe (never runs during SSR).
function initialRequest(): string | null {
  if (typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get("section");
}

type SectionDef = (typeof SECTIONS)[number];
const SECTION_BY_ID = new Map(SECTIONS.map((s) => [s.id, s]));

function AccordionItem({
  def,
  isOpen,
  onToggle,
  resume,
  headerRef,
  sortable,
}: {
  def: SectionDef;
  isOpen: boolean;
  onToggle: () => void;
  resume: Resume;
  headerRef: (el: HTMLButtonElement | null) => void;
  sortable?: { hidden: boolean; onToggleHidden: () => void };
}) {
  const { id, icon: Icon, Form, meta } = def;
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
    id,
    disabled: !sortable,
  });
  const hidden = sortable?.hidden ?? false;
  const label = SECTION_LABELS[id];

  return (
    <section
      ref={setNodeRef}
      aria-labelledby={`sec-${id}`}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`relative ${isDragging ? "z-10 bg-surface shadow-lg" : ""}`}
    >
      <div className={`group flex items-center transition-colors hover:bg-hover ${isOpen ? "bg-surface-2" : ""}`}>
        {sortable ? (
          <button
            type="button"
            ref={setActivatorNodeRef}
            {...attributes}
            {...listeners}
            aria-label={`Reorder ${label}`}
            title="Drag to reorder"
            className="ml-1 flex h-8 w-6 shrink-0 cursor-grab touch-none items-center justify-center rounded text-muted opacity-60 hover:text-ink group-hover:opacity-100 active:cursor-grabbing"
          >
            <GripVertical aria-hidden className="h-4 w-4" />
          </button>
        ) : (
          <span aria-hidden className="ml-1 w-6 shrink-0" />
        )}
        <h2 className="m-0 min-w-0 flex-1">
          <button
            ref={headerRef}
            id={`sec-${id}`}
            type="button"
            aria-expanded={isOpen}
            aria-controls={`panel-${id}`}
            onClick={onToggle}
            className="flex w-full scroll-mt-0 items-center gap-3 py-3.5 pl-1.5 pr-2 text-left"
          >
            <Icon aria-hidden className={`h-[18px] w-[18px] shrink-0 ${isOpen ? "text-accent-ink" : "text-muted"} ${hidden ? "opacity-50" : ""}`} strokeWidth={1.75} />
            <span className={`flex-1 truncate font-display text-sm font-semibold ${hidden ? "text-muted line-through decoration-1" : "text-ink"}`}>
              {id === "custom" && resume.customSection.title.trim() ? resume.customSection.title : label}
            </span>
            {hidden ? (
              <span className="text-xs text-muted">Hidden</span>
            ) : meta ? (
              <span className="max-w-[45%] truncate text-xs text-muted">{meta(resume)}</span>
            ) : null}
            <ChevronDown aria-hidden className={`h-4 w-4 shrink-0 text-muted transition-transform ${isOpen ? "rotate-180" : ""}`} />
          </button>
        </h2>
        {sortable ? (
          <button
            type="button"
            onClick={sortable.onToggleHidden}
            aria-pressed={hidden}
            aria-label={hidden ? `Show ${label} on the resume` : `Hide ${label} from the resume`}
            title={hidden ? "Show on resume" : "Hide from resume"}
            className="mr-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted hover:bg-surface hover:text-ink"
          >
            {hidden ? <EyeOff aria-hidden className="h-4 w-4" /> : <Eye aria-hidden className="h-4 w-4" />}
          </button>
        ) : (
          <span aria-hidden className="mr-3 w-8 shrink-0" />
        )}
      </div>
      {isOpen ? (
        <div id={`panel-${id}`} className="@container bg-surface px-5 pb-8 pt-5">
          {hidden ? (
            <p className="mb-4 rounded-md bg-surface-2 px-3 py-2 text-xs text-muted">
              This section is hidden — it won&apos;t appear in the preview or your downloads. Your entries are kept.
            </p>
          ) : null}
          <SectionTip section={id} />
          <Form />
        </div>
      ) : null}
    </section>
  );
}

function SectionAccordion({ open, onToggle }: { open: EditorSectionId | null; onToggle: (id: EditorSectionId) => void }) {
  const resume = useResumeStore((s) => s.resume);
  const updateResume = useResumeStore((s) => s.updateResume);
  const headerRefs = useRef<Partial<Record<EditorSectionId, HTMLButtonElement | null>>>({});
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  // Bring a newly opened section's header to the top of the panel. Not on
  // first load: the panel starts at the top, where the example-draft guide
  // (if any) sits above the sections.
  const lastOpen = useRef(open);
  useEffect(() => {
    if (lastOpen.current === open) return;
    lastOpen.current = open;
    if (open) headerRefs.current[open]?.scrollIntoView({ block: "start" });
  }, [open]);

  // The resume's own section order drives the editor, so what you see here
  // matches the page. Template and contact stay first, ATS last.
  const { sectionOrder, hiddenSections } = normalizeResume(resume);
  const hidden = new Set(hiddenSections);

  function onDragEnd({ active, over }: DragEndEvent) {
    if (!over || active.id === over.id) return;
    updateResume((draft) => {
      const order = normalizeResume(draft).sectionOrder;
      const from = order.indexOf(active.id as SectionId);
      const to = order.indexOf(over.id as SectionId);
      if (from === -1 || to === -1) return draft;
      return { ...draft, sectionOrder: arrayMove(order, from, to) };
    });
  }

  function toggleHidden(id: SectionId) {
    updateResume((draft) => {
      const current = draft.hiddenSections ?? [];
      return {
        ...draft,
        hiddenSections: current.includes(id) ? current.filter((h) => h !== id) : [...current, id],
      };
    });
  }

  const item = (id: EditorSectionId, sortable?: SectionId) => {
    const def = SECTION_BY_ID.get(id);
    if (!def) return null;
    return (
      <AccordionItem
        key={id}
        def={def}
        resume={resume}
        isOpen={open === id}
        onToggle={() => onToggle(id)}
        headerRef={(el) => {
          headerRefs.current[id] = el;
        }}
        sortable={sortable ? { hidden: hidden.has(sortable), onToggleHidden: () => toggleHidden(sortable) } : undefined}
      />
    );
  };

  const movable = sectionOrder.filter((id) => SECTION_BY_ID.has(id));

  return (
    <div className="divide-y divide-line">
      {item("template")}
      {item("contact")}
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        <SortableContext items={movable} strategy={verticalListSortingStrategy}>
          <div className="divide-y divide-line">{movable.map((id) => item(id, id))}</div>
        </SortableContext>
      </DndContext>
      {item("ats")}
    </div>
  );
}

const MOBILE_TABS: { id: MobileTab; label: string }[] = [
  { id: "edit", label: "Edit" },
  { id: "preview", label: "Preview" },
  { id: "ai", label: "AI Assistant" },
];

export function BuilderShell() {
  const [open, setOpen] = useState<EditorSectionId | null>(() => {
    const requested = initialRequest();
    return SECTION_IDS.includes(requested as EditorSectionId) ? (requested as EditorSectionId) : "contact";
  });
  const aiPanel = useEditorUiStore((s) => s.aiPanel);
  const setAiPanel = useEditorUiStore((s) => s.setAiPanel);
  const previewMode = useEditorUiStore((s) => s.previewMode);
  const setPreviewMode = useEditorUiStore((s) => s.setPreviewMode);
  const mobileTab = useEditorUiStore((s) => s.mobileTab);
  const setMobileTab = useEditorUiStore((s) => s.setMobileTab);
  const exampleOrigin = useResumeStore((s) => s.exampleOrigin);
  const resume = useResumeStore((s) => s.resume);
  // Sample text from a resume example that is still on the resume; the
  // form fields holding it are marked until the user replaces it.
  const sampleValues = useMemo(
    () => (exampleOrigin ? sampleValueSet(unchangedSamples(exampleOrigin, resume)) : null),
    [exampleOrigin, resume]
  );

  // ?section=ai (e.g. "Fix with AI" from the ATS checker page) opens the assistant.
  useEffect(() => {
    if (initialRequest() === "ai") {
      setAiPanel("open");
      setMobileTab("ai");
    }
  }, [setAiPanel, setMobileTab]);

  // Other components ask for a section via this event (ATS fixes, tailoring).
  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      setPreviewMode(false);
      if (id === "ai") {
        setAiPanel("open");
        setMobileTab("ai");
      } else if (SECTION_IDS.includes(id as EditorSectionId)) {
        setOpen(id as EditorSectionId);
        setMobileTab("edit");
      }
    };
    window.addEventListener("builder:open-section", onOpen);
    return () => window.removeEventListener("builder:open-section", onOpen);
  }, [setAiPanel, setMobileTab, setPreviewMode]);

  const aiDesktopClass =
    aiPanel === "auto" ? "md:hidden xl:flex" : aiPanel === "open" ? "md:flex" : "md:hidden";

  return (
    <div className="flex h-full flex-col">
      <EditorToolbar
        onOpenSection={(id) => {
          setOpen(id);
          setPreviewMode(false);
          setMobileTab("edit");
        }}
      />

      <div role="tablist" aria-label="Editor views" className="flex shrink-0 border-b border-line bg-surface md:hidden">
        {MOBILE_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={mobileTab === t.id}
            onClick={() => setMobileTab(t.id)}
            className={`flex-1 border-b-2 py-2.5 font-display text-sm font-medium ${
              mobileTab === t.id ? "border-plum text-accent-ink" : "border-transparent text-muted"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="relative flex min-h-0 flex-1">
        {/* Left: editing */}
        <aside
          aria-label="Resume sections"
          className={`min-h-0 w-full shrink-0 flex-col overflow-y-auto border-line bg-page md:w-[400px] md:border-r lg:w-[460px] 2xl:w-[540px] ${
            mobileTab === "edit" ? "flex" : "hidden"
          } ${previewMode ? "md:hidden" : "md:flex"}`}
        >
          <ExampleStartPrompt />
          <ExampleDraftPanel />
          <SampleValuesContext.Provider value={sampleValues}>
            <SectionAccordion open={open} onToggle={(id) => setOpen((cur) => (cur === id ? null : id))} />
          </SampleValuesContext.Provider>
        </aside>

        {/* Centre: live preview */}
        <section
          aria-label="Live preview"
          className={`min-h-0 min-w-0 flex-1 flex-col ${mobileTab === "preview" ? "flex" : "hidden"} md:flex`}
        >
          <PreviewErrorBoundary>
            <PreviewPane />
          </PreviewErrorBoundary>
        </section>

        {/* Right: AI assistant. One instance for every layout, so a request
            in flight survives switching tabs or resizing. */}
        <aside
          aria-label="AI assistant"
          className={`min-h-0 w-full shrink-0 flex-col border-line bg-surface md:absolute md:inset-y-0 md:right-0 md:z-20 md:w-[380px] md:border-l md:shadow-lg xl:static xl:shadow-none ${
            mobileTab === "ai" ? "flex" : "hidden"
          } ${previewMode ? "md:hidden" : aiDesktopClass}`}
        >
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-ink">
              <Sparkles aria-hidden className="h-4 w-4 text-accent-ink" /> AI Assistant
            </h2>
            <button
              type="button"
              onClick={() => setAiPanel("closed")}
              aria-label="Close AI assistant"
              className="hidden rounded-md p-1 text-muted hover:bg-hover hover:text-ink md:block"
            >
              <X aria-hidden className="h-4 w-4" />
            </button>
          </div>
          <div className="flex min-h-0 flex-1 flex-col p-4">
            <AIPanel />
          </div>
        </aside>
      </div>
    </div>
  );
}
