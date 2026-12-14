import { AppIcon } from "./AppIcon";
import { Tooltip } from "./Tooltip";
import { getTech } from "@/data/tech";
import { cn } from "@/lib/cn";
import { getTechUsage } from "@/lib/stats";

const invertClass = "dark:[filter:invert(1)_hue-rotate(180deg)]";

export function TechGlyph({
  id,
  size = 20,
  className,
}: {
  id: string;
  size?: number;
  className?: string;
}) {
  const item = getTech(id);
  return (
    <AppIcon
      icon={item.icon}
      width={size}
      height={size}
      aria-hidden
      className={cn(
        "shrink-0",
        item.invertOnDark && invertClass,
        item.tone === "accent" && "text-accent",
        item.tone === "fg" && "text-fg",
        className,
      )}
    />
  );
}

/** Compact pill with icon + label, used on project cards. */
export function TechChip({ id, className }: { id: string; className?: string }) {
  const item = getTech(id);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2/60 py-1 pr-2.5 pl-1.5 text-xs font-medium text-muted",
        className,
      )}
    >
      <TechGlyph id={id} size={16} />
      {item.label}
    </span>
  );
}

/** Larger tile with the label below the logo, used in the skills grid. */
export function TechTile({ id }: { id: string }) {
  const item = getTech(id);
  const usage = getTechUsage(id);
  const used = usage.projects + usage.roles;
  const detail = [
    usage.projects ? `${usage.projects} project${usage.projects > 1 ? "s" : ""}` : "",
    usage.roles ? `${usage.roles} role${usage.roles > 1 ? "s" : ""}` : "",
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <li className="group relative">
      <Tooltip
        label={detail ? `${item.label} · ${detail}` : item.label}
        className="flex w-full"
        bubbleClassName="max-sm:hidden"
      >
        <span className="flex w-full flex-col items-center gap-2 rounded-2xl border border-border bg-surface/60 px-2 py-3 text-center transition duration-200 group-hover:-translate-y-0.5 group-hover:border-accent/50">
          <TechGlyph id={id} size={32} className="transition group-hover:scale-110" />
          <span className="text-[0.7rem] leading-tight font-medium text-muted group-hover:text-fg">
            {item.label}
          </span>
          {usage.current && (
            <span
              className="absolute top-2 left-2 size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]"
              aria-hidden
            />
          )}
          {used > 0 && (
            <span className="absolute top-1.5 right-2 font-mono text-[0.6rem] text-muted/80">
              ×{used}
            </span>
          )}
          <span className="sr-only">
            {[detail && `used in ${detail}`, usage.current && "in my current stack"]
              .filter(Boolean)
              .join(", ")}
          </span>
        </span>
      </Tooltip>
    </li>
  );
}
