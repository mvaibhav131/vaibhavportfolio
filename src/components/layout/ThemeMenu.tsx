import { useEffect, useRef, useState } from "react";
import { Palette } from "lucide-react";
import { Tooltip } from "@/components/ui/Tooltip";
import { ThemeControls } from "./ThemeControls";

/** Desktop theme popover. On mobile the same controls live inside the "More" sheet. */
export function ThemeMenu() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <Tooltip
        label="Theme & accent"
        side="bottom"
        bubbleClassName={open ? "hidden" : undefined}
      >
        <button
          type="button"
          aria-label="Theme settings"
          aria-expanded={open}
          aria-haspopup="true"
          onClick={() => setOpen((value) => !value)}
          className="grid size-10 place-items-center rounded-full text-muted transition hover:bg-surface-2/70 hover:text-fg"
        >
          <Palette className="size-5" aria-hidden />
        </button>
      </Tooltip>
      {open && (
        <div className="absolute top-full right-0 mt-3 w-80 animate-pop-in rounded-2xl p-4 shadow-card glass">
          <ThemeControls />
        </div>
      )}
    </div>
  );
}
