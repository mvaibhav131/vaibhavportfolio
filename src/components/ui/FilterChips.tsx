import { cn } from "@/lib/cn";

interface FilterChipsProps<T extends string> {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: { id: T; label: string; count?: number }[];
  className?: string;
}

/** Single-select filter rendered as a group of toggle buttons. */
export function FilterChips<T extends string>({
  label,
  value,
  onChange,
  options,
  className,
}: FilterChipsProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "-mx-4 scrollbar-none flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0",
        className,
      )}
    >
      {options.map((option) => {
        const selected = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.id)}
            className={cn(
              "inline-flex h-11 min-w-0 flex-1 shrink-0 items-center justify-center gap-1.5 rounded-full border px-3 text-sm font-medium whitespace-nowrap transition sm:flex-none sm:gap-2 sm:px-5",
              selected
                ? "border-transparent bg-gradient-accent text-accent-fg shadow-lg shadow-accent/25"
                : "border-border bg-surface/50 text-muted hover:border-accent/40 hover:text-fg",
            )}
          >
            {option.label}
            {option.count !== undefined && (
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-xs",
                  selected ? "bg-black/15" : "bg-surface-2 text-muted",
                )}
              >
                {option.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
