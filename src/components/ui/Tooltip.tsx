import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface TooltipProps {
  /** Short text shown on hover or keyboard focus. */
  label: string;
  side?: "top" | "bottom";
  /** Classes for the wrapper (use it to control layout of the trigger). */
  className?: string;
  /** Classes for the bubble, e.g. to hide it in some states. */
  bubbleClassName?: string;
  children: ReactNode;
}

/**
 * CSS-only tooltip. The trigger keeps its own accessible name (aria-label / text), so the bubble
 * is hidden from assistive tech. It shows on hover (pointer devices) and on keyboard focus only,
 * so it never sticks after a tap on touch screens.
 */
export function Tooltip({
  label,
  side = "top",
  className,
  bubbleClassName,
  children,
}: TooltipProps) {
  const top = side === "top";
  return (
    <span className={cn("group/tip relative inline-flex", className)}>
      {children}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute left-1/2 z-50 -translate-x-1/2 rounded-lg bg-fg px-2.5 py-1.5 text-xs leading-none font-medium whitespace-nowrap text-bg opacity-0 shadow-lg transition duration-150",
          "group-hover/tip:opacity-100 group-hover/tip:delay-200 group-has-[:focus-visible]/tip:opacity-100",
          top
            ? "bottom-full mb-2.5 translate-y-1 group-hover/tip:translate-y-0 group-has-[:focus-visible]/tip:translate-y-0"
            : "top-full mt-2.5 -translate-y-1 group-hover/tip:translate-y-0 group-has-[:focus-visible]/tip:translate-y-0",
          bubbleClassName,
        )}
      >
        {label}
        <span
          className={cn(
            "absolute left-1/2 size-2 -translate-x-1/2 rotate-45 bg-fg",
            top ? "-bottom-1" : "-top-1",
          )}
        />
      </span>
    </span>
  );
}
