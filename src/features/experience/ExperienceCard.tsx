import { useState } from "react";
import { ChevronDown, MapPin, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { TechChip } from "@/components/ui/Tech";
import type { ExperienceItem } from "@/data/types";
import { imageUrl } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { formatDuration, formatPeriod } from "@/lib/format";

export function ExperienceCard({
  item,
  defaultOpen = false,
}: {
  item: ExperienceItem;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const logo = imageUrl(item.logo);
  const panelId = `exp-${item.id}`;
  const current = item.end === "present";

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex items-start gap-4">
        <div className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-2xl bg-white p-2 shadow-sm">
          {logo ? (
            <img
              src={logo}
              alt={`${item.company} logo`}
              width={56}
              height={56}
              loading="lazy"
              className="size-full object-contain"
            />
          ) : (
            <span className="font-display text-sm font-bold text-neutral-700">
              {item.company.slice(0, 2).toUpperCase()}
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 className="font-display text-lg leading-snug font-semibold sm:text-xl">
              {item.role}
            </h3>
            {current && (
              <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-semibold text-accent">
                Current
              </span>
            )}
          </div>
          <a
            href={item.companyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-accent hover:underline"
          >
            {item.company}
          </a>
          {item.legalName && (
            <span className="ml-1.5 text-xs text-muted sm:text-sm">
              ({item.legalName})
            </span>
          )}
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted sm:text-sm">
            <span>
              {formatPeriod(item.start, item.end)} ·{" "}
              {formatDuration(item.start, item.end)}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3.5" aria-hidden />
              {item.location}
            </span>
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
        {item.summary}
      </p>

      {item.badges && item.badges.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Focus areas">
          {item.badges.map((badge) => (
            <li
              key={badge}
              className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent"
            >
              <Sparkles className="size-3" aria-hidden />
              {badge}
            </li>
          ))}
        </ul>
      )}

      {open && (
        <ul id={panelId} className="mt-4 space-y-2.5">
          {item.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-muted">
              <span
                className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient-accent"
                aria-hidden
              />
              {highlight}
            </li>
          ))}
        </ul>
      )}

      {open && item.tech && item.tech.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {item.tech.map((id) => (
            <li key={id}>
              <TechChip id={id} />
            </li>
          ))}
        </ul>
      )}

      {item.highlights.length > 0 && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="mt-4 inline-flex h-9 items-center gap-1 text-sm font-medium text-muted transition hover:text-fg"
        >
          {open ? "Show less" : "Show details"}
          <ChevronDown
            className={cn("size-4 transition-transform", open && "rotate-180")}
            aria-hidden
          />
        </button>
      )}
    </Card>
  );
}
