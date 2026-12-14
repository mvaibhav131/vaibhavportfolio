import { useId, useRef, useState, type KeyboardEvent } from "react";
import {
  Check,
  Cloud,
  Database,
  Layers,
  Network,
  Palette,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { TechChip, TechTile } from "@/components/ui/Tech";
import { skills } from "@/data/skills";
import { cn } from "@/lib/cn";
import { getCurrentStack } from "@/lib/stats";

const categoryIcons: Record<string, LucideIcon> = {
  ai: Sparkles,
  architecture: Network,
  fullstack: Layers,
  cloud: Cloud,
  data: Database,
  product: Palette,
};

/** Technologies from the current role, so visitors see what is in daily use right now. */
function DailyStack() {
  const current = getCurrentStack();
  if (!current) return null;
  return (
    <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-border bg-surface/40 p-4 sm:flex-row sm:items-center sm:gap-5">
      <p className="inline-flex shrink-0 items-center gap-2.5 label-mono text-muted">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping-slow rounded-full bg-emerald-400/70" />
          <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
        </span>
        Daily stack · {current.company}
      </p>
      <ul
        aria-label={`Technologies used daily at ${current.company}`}
        className="-mx-4 scrollbar-none flex gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {current.tech.map((id) => (
          <li key={id} className="shrink-0">
            <TechChip id={id} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Skills() {
  const [activeId, setActiveId] = useState(skills[0]?.id ?? "");
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = skills.find((category) => category.id === activeId) ?? skills[0];

  // Arrow-key roving focus, per the WAI-ARIA tabs pattern.
  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const last = skills.length - 1;
    const next =
      event.key === "ArrowRight"
        ? index === last
          ? 0
          : index + 1
        : event.key === "ArrowLeft"
          ? index === 0
            ? last
            : index - 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    const target = skills[next];
    if (target) setActiveId(target.id);
    tabRefs.current[next]?.focus();
  };

  if (!active) return null;

  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Skills"
        title="A full-stack toolkit, built for production"
        description="What I reach for to ship reliable, scalable products. A green dot marks the daily stack; ×N counts the projects and roles each technology appears in."
      />

      <Reveal>
        <DailyStack />
        <div
          role="tablist"
          aria-label="Skill categories"
          className="-mx-4 mb-6 scrollbar-none flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {skills.map((category, index) => {
            const selected = category.id === active.id;
            const CategoryIcon = categoryIcons[category.id];
            return (
              <button
                key={category.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${category.id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(category.id)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={cn(
                  "inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition sm:px-5",
                  selected
                    ? "border-transparent bg-gradient-accent text-accent-fg shadow-lg shadow-accent/25"
                    : "border-border bg-surface/50 text-muted hover:border-accent/40 hover:text-fg",
                )}
              >
                {CategoryIcon && <CategoryIcon className="size-4" aria-hidden />}
                {category.label}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`${baseId}-panel`}
          aria-labelledby={`${baseId}-tab-${active.id}`}
        >
          <Card
            key={active.id}
            className="grid animate-fade-up grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-[1fr_1.1fr]"
          >
            <div>
              <h3 className="font-display text-xl font-semibold sm:text-2xl">
                {active.title}
              </h3>
              <p className="mt-1 mb-5 text-sm text-muted">{active.blurb}</p>
              <ul className="space-y-3">
                {active.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-sm leading-relaxed text-muted"
                  >
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
            <ul className="grid grid-cols-3 content-start gap-2.5 sm:grid-cols-4">
              {active.tech.map((id) => (
                <TechTile key={id} id={id} />
              ))}
            </ul>
          </Card>
        </div>
      </Reveal>
    </Section>
  );
}
