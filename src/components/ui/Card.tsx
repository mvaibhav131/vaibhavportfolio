import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

interface CardProps extends ComponentProps<"div"> {
  interactive?: boolean;
}

export function Card({ className, interactive = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "tile shadow-card",
        interactive &&
          "hover:-translate-y-1 hover:shadow-[0_18px_50px_-22px_var(--accent)]",
        className,
      )}
      {...props}
    />
  );
}

export function Chip({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2/60 px-3 py-1 text-xs font-medium text-muted",
        className,
      )}
      {...props}
    />
  );
}
