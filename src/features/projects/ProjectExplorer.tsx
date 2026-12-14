import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ChevronDown, ChevronRight, X } from "lucide-react";
import { Dialog } from "@/components/ui/Dialog";
import type { Project } from "@/data/types";
import { cn } from "@/lib/cn";
import { BrowserMock, KindTag, ProjectDetails, ProjectThumb } from "./ProjectParts";

interface ProjectExplorerProps {
  items: Project[];
  /** Rendered under the list, e.g. a "view all" link. */
  footer?: ReactNode;
  /** How many projects the mobile view shows as cards. */
  initialCount?: number;
  /** Mobile: offer a "Show more" button for the projects beyond `initialCount`. */
  showMore?: boolean;
}

/**
 * Desktop: a master-detail viewer — a tall sticky list of every project on the left, the full story on the right.
 * Mobile: nobody scrolls a chip row, so the best few projects are cards you can see at once; a tap opens the
 * story in a bottom sheet and the rest sit behind "Show more".
 */
export function ProjectExplorer({
  items,
  footer,
  initialCount = 4,
  showMore = true,
}: ProjectExplorerProps) {
  return (
    <>
      <div className="hidden lg:block">
        <MasterDetail items={items} footer={footer} />
      </div>
      <div className="lg:hidden">
        <MobileCards
          items={items}
          footer={footer}
          initialCount={initialCount}
          showMore={showMore}
        />
      </div>
    </>
  );
}

function MasterDetail({ items, footer }: Pick<ProjectExplorerProps, "items" | "footer">) {
  const [activeId, setActiveId] = useState(items[0]?.id);
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const index = Math.max(
    0,
    items.findIndex((item) => item.id === activeId),
  );
  const active = items[index];
  if (!active) return null;

  const select = (next: number) => {
    const target = items[next];
    if (!target) return;
    setActiveId(target.id);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const last = items.length - 1;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      select(index === last ? 0 : index + 1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      select(index === 0 ? last : index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      select(0);
    } else if (event.key === "End") {
      event.preventDefault();
      select(last);
    }
  };

  return (
    <div className="grid grid-cols-[minmax(0,23rem)_minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
      <div className="sticky top-24 flex min-w-0 flex-col gap-3 self-start">
        <div
          role="tablist"
          aria-label="Projects"
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
          className="flex max-h-[calc(100dvh-10rem)] flex-col gap-1 overflow-y-auto pr-1"
        >
          {items.map((item, i) => {
            const selected = i === index;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  tabRefs.current[i] = node;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${item.id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                title={`${item.name} · ${item.sector}`}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "group flex shrink-0 items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition",
                  selected
                    ? "border-accent/50 bg-accent/10"
                    : "border-border bg-surface/40 hover:border-accent/30 hover:bg-surface-2/50",
                )}
              >
                <span
                  className={cn(
                    "w-6 shrink-0 label-mono",
                    selected ? "text-accent" : "text-muted",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "min-w-0 flex-1 truncate text-[0.95rem] font-medium",
                    selected ? "text-fg" : "text-muted group-hover:text-fg",
                  )}
                >
                  {item.name}
                </span>
                <KindTag kind={item.kind} className="px-1.5 py-0 text-[0.6rem]" />
              </button>
            );
          })}
        </div>
        {footer}
      </div>

      <article
        key={active.id}
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${active.id}`}
        className="tile animate-fade-up space-y-5 p-4"
      >
        <BrowserMock project={active} />
        <div className="px-3 pb-2">
          <ProjectDetails project={active} />
        </div>
      </article>
    </div>
  );
}

function MobileCards({
  items,
  footer,
  initialCount = 4,
  showMore = true,
}: Pick<ProjectExplorerProps, "items" | "footer" | "initialCount" | "showMore">) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const top = items.slice(0, initialCount);
  const rest = showMore ? items.slice(initialCount) : [];
  const open = items.find((item) => item.id === openId);

  return (
    <div className="space-y-4">
      <div>
        <p className="mb-3 label-mono text-muted">Top picks</p>
        <ul className="grid grid-cols-2 gap-3">
          {top.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setOpenId(item.id)}
                aria-haspopup="dialog"
                className="tile flex h-full w-full flex-col overflow-hidden text-left transition active:scale-[0.97]"
              >
                <ProjectThumb project={item} />
                <span className="flex flex-1 flex-col gap-1.5 p-3">
                  <span className="font-display text-[0.95rem] leading-snug font-semibold">
                    {item.name}
                  </span>
                  <span className="line-clamp-3 text-[0.78rem] leading-snug text-muted">
                    {item.summary}
                  </span>
                  <span className="mt-auto flex items-center justify-between gap-2 pt-1.5">
                    <KindTag kind={item.kind} />
                    <ChevronRight className="size-4 text-muted" aria-hidden />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {rest.length > 0 && (
        <div>
          {expanded && (
            <ul className="mb-3 grid animate-fade-up gap-2">
              {rest.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(item.id)}
                    aria-haspopup="dialog"
                    className="flex w-full items-center gap-3 rounded-2xl border border-border bg-surface/50 px-4 py-3 text-left transition active:bg-surface-2"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="truncate font-medium">{item.name}</span>
                        <KindTag kind={item.kind} className="px-1.5 py-0 text-[0.6rem]" />
                      </span>
                      <span className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                        {item.summary}
                      </span>
                    </span>
                    <ChevronRight className="size-4 shrink-0 text-muted" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          )}
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-border bg-surface/50 text-sm font-medium text-muted transition active:bg-surface-2"
          >
            {expanded
              ? "Show fewer"
              : `Show ${rest.length} more project${rest.length > 1 ? "s" : ""}`}
            <ChevronDown
              className={cn("size-4 transition-transform", expanded && "rotate-180")}
              aria-hidden
            />
          </button>
        </div>
      )}

      {footer}

      <Dialog
        open={Boolean(open)}
        onClose={() => setOpenId(null)}
        label={open ? `${open.name} details` : "Project details"}
        variant="sheet"
      >
        {open && (
          <div className="max-h-[88dvh] overflow-y-auto rounded-t-3xl border-t border-border bg-surface pb-safe">
            <div className="sticky top-0 z-10 flex h-12 items-center justify-center bg-surface/95 backdrop-blur">
              <span className="h-1.5 w-12 rounded-full bg-border" aria-hidden />
              <button
                type="button"
                onClick={() => setOpenId(null)}
                aria-label="Close project details"
                className="absolute top-1 right-3 grid size-10 place-items-center rounded-full text-muted hover:text-fg"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <div className="space-y-5 px-4 pb-8">
              <BrowserMock project={open} />
              <ProjectDetails project={open} />
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
