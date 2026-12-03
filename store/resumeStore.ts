import { create } from "zustand";
import { persist } from "zustand/middleware";
import { EMPTY_RESUME, normalizeResume, type Resume } from "@/lib/schema/resume";
import { DEFAULT_PAPER_SIZE, type PaperSize } from "@/lib/paperSize";

const MAX_HISTORY = 50;
// Keystrokes closer together than this form one undo step, so Undo
// reverts a burst of typing rather than a single character.
const EDIT_BURST_MS = 1200;

interface ResumeState {
  resume: Resume;
  selectedTemplateId: string;
  // null means "use the template's own default accent".
  selectedAccentColor: string | null;
  hasHydrated: boolean;
  undoStack: Resume[];
  redoStack: Resume[];
  /** Time of the last recorded edit; groups typing into undo steps. Not persisted. */
  lastEditAt: number;
  /** User-chosen name for this resume (shown in the editor toolbar). "" = derive from the contact name. */
  documentName: string;
  paperSize: PaperSize;

  setHasHydrated: (value: boolean) => void;
  setResume: (resume: Resume) => void;
  updateResume: (updater: (draft: Resume) => Resume) => void;
  replaceResume: (resume: Resume) => void;
  setSelectedTemplateId: (id: string) => void;
  setSelectedAccentColor: (color: string | null) => void;
  setDocumentName: (name: string) => void;
  setPaperSize: (size: PaperSize) => void;
  snapshotBeforeChange: () => void;
  undo: () => void;
  redo: () => void;
}

export const useResumeStore = create<ResumeState>()(
  persist(
    (set, get) => ({
      resume: EMPTY_RESUME,
      selectedTemplateId: "classic",
      selectedAccentColor: null,
      hasHydrated: false,
      undoStack: [],
      redoStack: [],
      lastEditAt: 0,
      documentName: "",
      paperSize: DEFAULT_PAPER_SIZE,

      setHasHydrated: (value) => set({ hasHydrated: value }),

      setResume: (resume) => set({ resume }),

      // Every form edit goes through here. The first edit of a burst
      // records the pre-edit resume so the toolbar's Undo can restore it.
      updateResume: (updater) =>
        set((state) => {
          const now = Date.now();
          const startsBurst = now - state.lastEditAt > EDIT_BURST_MS;
          return {
            resume: updater(state.resume),
            lastEditAt: now,
            ...(startsBurst
              ? { undoStack: [...state.undoStack, state.resume].slice(-MAX_HISTORY), redoStack: [] }
              : {}),
          };
        }),

      // Used by AI-applied edits and destructive actions (e.g. resume
      // replacement from an upload) so they can be undone — there is no
      // server-side version history to fall back on.
      snapshotBeforeChange: () =>
        set((state) => ({
          undoStack: [...state.undoStack, state.resume].slice(-MAX_HISTORY),
          redoStack: [],
          // The change that follows belongs to this snapshot — don't
          // let updateResume record a second one for it.
          lastEditAt: Date.now(),
        })),

      replaceResume: (resume) => {
        get().snapshotBeforeChange();
        set({ resume: normalizeResume(resume) });
      },

      setSelectedTemplateId: (id) => set({ selectedTemplateId: id }),

      setSelectedAccentColor: (color) => set({ selectedAccentColor: color }),

      setDocumentName: (name) => set({ documentName: name.slice(0, 80) }),

      setPaperSize: (paperSize) => set({ paperSize }),

      undo: () =>
        set((state) => {
          const previous = state.undoStack.at(-1);
          if (!previous) return state;
          return {
            resume: previous,
            lastEditAt: 0,
            undoStack: state.undoStack.slice(0, -1),
            redoStack: [...state.redoStack, state.resume].slice(-MAX_HISTORY),
          };
        }),

      redo: () =>
        set((state) => {
          const next = state.redoStack.at(-1);
          if (!next) return state;
          return {
            resume: next,
            lastEditAt: 0,
            redoStack: state.redoStack.slice(0, -1),
            undoStack: [...state.undoStack, state.resume].slice(-MAX_HISTORY),
          };
        }),
    }),
    {
      name: "resume-builder:v1",
      version: 3,
      // Only persist the actual resume data + selection, not transient UI
      // state like hydration flag or undo/redo stacks.
      partialize: (state) => ({
        resume: state.resume,
        selectedTemplateId: state.selectedTemplateId,
        selectedAccentColor: state.selectedAccentColor,
        documentName: state.documentName,
        paperSize: state.paperSize,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
      // v2 added `projects` to each experience entry; v3 added languages,
      // a custom section, hidden sections and new section ids. Backfill
      // all of it so older saved resumes never hit `undefined.map`.
      migrate: (persistedState) => {
        const state = persistedState as ResumeState;
        if (!state?.resume?.experience) return state;
        return {
          ...state,
          resume: normalizeResume({
            ...state.resume,
            experience: state.resume.experience.map((e) => ({
              ...e,
              projects: e.projects ?? [],
            })),
          }),
        };
      },
    }
  )
);
