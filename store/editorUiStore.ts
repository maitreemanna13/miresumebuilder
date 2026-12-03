import { create } from "zustand";

// Transient editor layout state shared by the toolbar and the panels.
// Not persisted: the editor always opens in its default layout.

/** "auto": AI column shows on wide screens (≥1280px) and is hidden below. */
export type AiPanelState = "auto" | "open" | "closed";
export type MobileTab = "edit" | "preview" | "ai";

interface EditorUiState {
  aiPanel: AiPanelState;
  previewMode: boolean;
  mobileTab: MobileTab;
  setAiPanel: (state: AiPanelState) => void;
  toggleAiPanel: () => void;
  setPreviewMode: (on: boolean) => void;
  setMobileTab: (tab: MobileTab) => void;
}

function aiVisibleNow(state: AiPanelState): boolean {
  if (state !== "auto") return state === "open";
  return typeof window !== "undefined" && window.matchMedia("(min-width: 1280px)").matches;
}

export const useEditorUiStore = create<EditorUiState>()((set, get) => ({
  aiPanel: "auto",
  previewMode: false,
  mobileTab: "edit",
  setAiPanel: (aiPanel) => set({ aiPanel }),
  toggleAiPanel: () => set({ aiPanel: aiVisibleNow(get().aiPanel) ? "closed" : "open", previewMode: false }),
  setPreviewMode: (previewMode) => set({ previewMode }),
  setMobileTab: (mobileTab) => set({ mobileTab }),
}));
