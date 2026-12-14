import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import { Tooltip } from "@/components/ui/Tooltip";
import { cn } from "@/lib/cn";
import { ACCENTS, useThemeStore, type Mode } from "@/store/theme";

const modes: { id: Mode; label: string; icon: LucideIcon }[] = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
  { id: "system", label: "System", icon: Monitor },
];

export function ThemeControls({ className }: { className?: string }) {
  const mode = useThemeStore((state) => state.mode);
  const accent = useThemeStore((state) => state.accent);
  const setMode = useThemeStore((state) => state.setMode);
  const setAccent = useThemeStore((state) => state.setAccent);

  return (
    <div className={cn("space-y-5", className)}>
      <div>
        <p className="mb-2 text-xs font-semibold tracking-wider text-muted uppercase">
          Appearance
        </p>
        <div
          role="radiogroup"
          aria-label="Colour mode"
          className="grid grid-cols-3 gap-1 rounded-full border border-border bg-surface-2/60 p-1"
        >
          {modes.map(({ id, label, icon: ModeIcon }) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={mode === id}
              onClick={() => setMode(id)}
              className={cn(
                "flex h-10 items-center justify-center gap-1.5 rounded-full text-sm font-medium transition",
                mode === id
                  ? "bg-gradient-accent text-accent-fg shadow-md"
                  : "text-muted hover:text-fg",
              )}
            >
              <ModeIcon className="size-4" aria-hidden />
              {label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold tracking-wider text-muted uppercase">
          Accent
        </p>
        <div
          role="radiogroup"
          aria-label="Accent colour"
          className="flex flex-wrap gap-3"
        >
          {ACCENTS.map(({ id, label, swatch }) => (
            <Tooltip key={id} label={label}>
              <button
                type="button"
                role="radio"
                aria-checked={accent === id}
                aria-label={label}
                onClick={() => setAccent(id)}
                style={{ backgroundColor: swatch }}
                className={cn(
                  "size-9 rounded-full ring-2 ring-offset-2 ring-offset-bg transition hover:scale-110",
                  accent === id ? "ring-fg" : "ring-transparent",
                )}
              />
            </Tooltip>
          ))}
        </div>
      </div>
    </div>
  );
}
