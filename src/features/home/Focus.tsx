import { Bot, Network, Users, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { TechGlyph } from "@/components/ui/Tech";
import { Tooltip } from "@/components/ui/Tooltip";
import { focusAreas, type FocusArea } from "@/data/focus";
import { getTech } from "@/data/tech";

const icons: Record<FocusArea["icon"], LucideIcon> = {
  ai: Bot,
  architecture: Network,
  leadership: Users,
};

export function Focus() {
  return (
    <Section id="focus">
      <SectionHeading
        eyebrow="What I bring"
        title="AI, architecture and leadership — on top of solid engineering"
        description="Anyone can wire up a framework. The leverage is in designing the system, applying AI where it genuinely helps, and growing the team around it."
      />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {focusAreas.map((area, index) => {
          const FocusIcon = icons[area.icon];
          return (
            <Reveal key={area.id} delay={index * 0.08} className="h-full">
              <Card interactive className="flex h-full flex-col gap-5 p-6 sm:p-7">
                <div className="flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-accent/15 text-accent">
                    <FocusIcon className="size-6" aria-hidden />
                  </span>
                  <span className="label-mono text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold">{area.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {area.description}
                  </p>
                </div>
                <ul className="space-y-2 text-sm">
                  {area.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-muted">
                      <span
                        className="mt-2 size-1.5 shrink-0 rounded-[2px] bg-gradient-accent"
                        aria-hidden
                      />
                      {point}
                    </li>
                  ))}
                </ul>
                <ul
                  className="mt-auto flex flex-wrap gap-2 border-t border-border pt-4"
                  aria-label={`${area.title} tools`}
                >
                  {area.tech.map((id) => (
                    <li key={id}>
                      <Tooltip label={getTech(id).label}>
                        <span className="grid size-9 place-items-center rounded-xl border border-border bg-surface-2/50">
                          <TechGlyph id={id} size={18} />
                          <span className="sr-only">{getTech(id).label}</span>
                        </span>
                      </Tooltip>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
