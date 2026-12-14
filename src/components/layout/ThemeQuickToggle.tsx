import { Moon, Sun } from "lucide-react";
import { resolveDark, useThemeStore } from "@/store/theme";

/** One-tap light/dark switch for small screens (full theme controls live in the "More" sheet). */
export function ThemeQuickToggle() {
  const mode = useThemeStore((state) => state.mode);
  const setMode = useThemeStore((state) => state.setMode);
  const dark = resolveDark(mode);

  return (
    <button
      type="button"
      onClick={() => setMode(dark ? "light" : "dark")}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="grid size-10 place-items-center rounded-full text-muted transition hover:bg-surface-2/70 hover:text-fg lg:hidden"
    >
      {dark ? (
        <Sun className="size-5" aria-hidden />
      ) : (
        <Moon className="size-5" aria-hidden />
      )}
    </button>
  );
}
