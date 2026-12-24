import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Mode = "light" | "dark" | "system";
export type Accent = "violet" | "blue" | "emerald" | "rose" | "amber" | "cyan";

export const ACCENTS: { id: Accent; label: string; swatch: string }[] = [
  { id: "violet", label: "Violet", swatch: "oklch(0.62 0.22 290)" },
  { id: "blue", label: "Blue", swatch: "oklch(0.62 0.2 255)" },
  { id: "emerald", label: "Emerald", swatch: "oklch(0.68 0.17 160)" },
  { id: "rose", label: "Rose", swatch: "oklch(0.64 0.22 15)" },
  { id: "amber", label: "Amber", swatch: "oklch(0.78 0.16 75)" },
  { id: "cyan", label: "Cyan", swatch: "oklch(0.72 0.13 205)" },
];

interface ThemeState {
  mode: Mode;
  accent: Accent;
  setMode: (mode: Mode) => void;
  setAccent: (accent: Accent) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      mode: "system",
      accent: "violet",
      setMode: (mode) => set({ mode }),
      setAccent: (accent) => set({ accent }),
    }),
    {
      name: "portfolio-theme-v2",
      partialize: ({ mode, accent }) => ({ mode, accent }),
    },
  ),
);

export function prefersDark(): boolean {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function resolveDark(mode: Mode): boolean {
  return mode === "dark" || (mode === "system" && prefersDark());
}

/** Applies the theme to <html> and keeps the browser UI colour in sync. */
export function applyTheme(mode: Mode, accent: Accent): void {
  const root = document.documentElement;
  const dark = resolveDark(mode);
  root.classList.toggle("dark", dark);
  root.dataset.accent = accent;
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
    .forEach((meta) => meta.setAttribute("content", dark ? "#0b0b12" : "#f7f7fb"));
}
