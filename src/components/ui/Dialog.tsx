import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  label: string;
  /** "sheet" docks to the bottom edge (mobile menu); "center" floats near the top (palette). */
  variant?: "sheet" | "center";
  className?: string;
  children: ReactNode;
}

/** Thin wrapper over the native <dialog>: top layer, focus trapping and Esc handling come free. */
export function Dialog({
  open,
  onClose,
  label,
  variant = "center",
  className,
  children,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose();
      }}
      className={cn(
        "bg-transparent p-0 text-fg backdrop:bg-black/55 backdrop:backdrop-blur-sm",
        variant === "sheet"
          ? "fixed inset-x-0 top-auto bottom-0 m-0 max-h-[88dvh] w-full max-w-none animate-sheet-up overflow-visible"
          : "mx-auto mt-[10dvh] w-[calc(100%-1.5rem)] max-w-xl animate-pop-in overflow-visible",
        className,
      )}
    >
      {open ? children : null}
    </dialog>
  );
}
