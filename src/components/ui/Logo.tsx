import { useId } from "react";
import { cn } from "@/lib/cn";

const letters =
  "M2 4h8.5L18 27 25.5 4H34L22 36H14ZM38 36V4h8.5L54 22 61.5 4H70v32h-8V17.5L57 29h-6l-5-11.5V36Z";

/**
 * Brand mark: a round badge with bold "VM" letterforms, filled with the same accent gradient
 * as the rest of the UI. Colours follow the active accent through CSS variables.
 */
export function Logo({ className }: { className?: string }) {
  const uid = useId();
  const fill = `${uid}-fill`;

  return (
    <svg
      viewBox="0 0 48 48"
      role="img"
      aria-label="VM"
      className={cn("shrink-0", className)}
    >
      <defs>
        <linearGradient
          id={fill}
          x1="6"
          y1="4"
          x2="42"
          y2="44"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="var(--accent)" />
          <stop offset="1" stopColor="var(--accent-2)" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="22" fill={`url(#${fill})`} />
      <path d="M2 24a22 22 0 0 1 44 0Z" fill="#fff" opacity="0.1" />
      <g transform="translate(6 14) scale(.5)">
        <path d={letters} transform="translate(0 2.4)" fill="#000" opacity="0.16" />
        <path d={letters} fill="var(--accent-fg)" />
      </g>
    </svg>
  );
}
