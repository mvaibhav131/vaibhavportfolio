import { create } from "zustand";

interface UiState {
  paletteOpen: boolean;
  menuOpen: boolean;
  assistantOpen: boolean;
  /** Question handed over from the command palette to the assistant. */
  assistantDraft: string;
  setPaletteOpen: (open: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  setAssistantOpen: (open: boolean) => void;
  askAssistant: (question: string) => void;
  clearDraft: () => void;
}

export const useUiStore = create<UiState>()((set) => ({
  paletteOpen: false,
  menuOpen: false,
  assistantOpen: false,
  assistantDraft: "",
  setPaletteOpen: (paletteOpen) =>
    set(
      paletteOpen
        ? { paletteOpen, assistantOpen: false, menuOpen: false }
        : { paletteOpen },
    ),
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  setAssistantOpen: (assistantOpen) => set({ assistantOpen }),
  askAssistant: (assistantDraft) =>
    set({ assistantDraft, assistantOpen: true, paletteOpen: false, menuOpen: false }),
  clearDraft: () => set({ assistantDraft: "" }),
}));
