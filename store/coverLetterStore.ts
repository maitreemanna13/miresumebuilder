import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  EMPTY_COVER_LETTER,
  normalizeCoverLetter,
  type CoverLetter,
  type CoverLetterDesignId,
} from "@/lib/schema/coverLetter";

const MAX_HISTORY = 50;
// Same as the resume editor: a burst of typing is one undo step.
const EDIT_BURST_MS = 1200;

interface CoverLetterState {
  letter: CoverLetter;
  /** null = the design that matches the resume's template. */
  designId: CoverLetterDesignId | null;
  /** null = the resume's accent colour (or the design's default). */
  accentColor: string | null;
  hasHydrated: boolean;
  undoStack: CoverLetter[];
  redoStack: CoverLetter[];
  lastEditAt: number;

  setHasHydrated: (value: boolean) => void;
  updateLetter: (updater: (draft: CoverLetter) => CoverLetter) => void;
  /** Replace the whole letter as one undoable step (AI drafts, "start over"). */
  replaceLetter: (letter: CoverLetter) => void;
  setDesignId: (id: CoverLetterDesignId | null) => void;
  setAccentColor: (color: string | null) => void;
  undo: () => void;
  redo: () => void;
}

export const useCoverLetterStore = create<CoverLetterState>()(
  persist(
    (set) => ({
      letter: EMPTY_COVER_LETTER,
      designId: null,
      accentColor: null,
      hasHydrated: false,
      undoStack: [],
      redoStack: [],
      lastEditAt: 0,

      setHasHydrated: (value) => set({ hasHydrated: value }),

      updateLetter: (updater) =>
        set((state) => {
          const now = Date.now();
          const startsBurst = now - state.lastEditAt > EDIT_BURST_MS;
          return {
            letter: updater(state.letter),
            lastEditAt: now,
            ...(startsBurst
              ? { undoStack: [...state.undoStack, state.letter].slice(-MAX_HISTORY), redoStack: [] }
              : {}),
          };
        }),

      replaceLetter: (letter) =>
        set((state) => ({
          letter: normalizeCoverLetter(letter),
          undoStack: [...state.undoStack, state.letter].slice(-MAX_HISTORY),
          redoStack: [],
          lastEditAt: 0,
        })),

      setDesignId: (designId) => set({ designId }),
      setAccentColor: (accentColor) => set({ accentColor }),

      undo: () =>
        set((state) => {
          const previous = state.undoStack.at(-1);
          if (!previous) return state;
          return {
            letter: previous,
            lastEditAt: 0,
            undoStack: state.undoStack.slice(0, -1),
            redoStack: [...state.redoStack, state.letter].slice(-MAX_HISTORY),
          };
        }),

      redo: () =>
        set((state) => {
          const next = state.redoStack.at(-1);
          if (!next) return state;
          return {
            letter: next,
            lastEditAt: 0,
            redoStack: state.redoStack.slice(0, -1),
            undoStack: [...state.undoStack, state.letter].slice(-MAX_HISTORY),
          };
        }),
    }),
    {
      // Its own key: the resume's saved data ("resume-builder:v1") is never touched.
      name: "cover-letter:v1",
      version: 1,
      partialize: (state) => ({ letter: state.letter, designId: state.designId, accentColor: state.accentColor }),
      merge: (persisted, current) => {
        const saved = (persisted ?? {}) as Partial<CoverLetterState>;
        return { ...current, ...saved, letter: normalizeCoverLetter(saved.letter) };
      },
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
