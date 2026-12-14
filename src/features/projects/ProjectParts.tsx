import { useState } from "react";
import { ArrowUpRight, Check, ImageDown } from "lucide-react";
import { AppIcon } from "@/components/ui/AppIcon";
import { LazyImage } from "@/components/ui/LazyImage";
import { TechChip, TechGlyph } from "@/components/ui/Tech";
import type { Project, ProjectKind } from "@/data/types";
import { posterSource } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { isLowData } from "@/lib/network";

function domainOf(url?: string): string {
  if (!url) return "localhost";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** Client / Personal label. Colour-coded so the two kinds are easy to tell apart in any list. */
export function KindTag({ kind, className }: { kind: ProjectKind; className?: string }) {
  const client = kind === "client";
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 label-mono",
        client
          ? "border-accent/40 bg-accent/10 text-accent"
          : "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
        className,
      )}
    >
      {client ? "Client" : "Personal"}
    </span>
  );
}

/** Once a visitor on a data-saver connection loads one preview, the rest follow without asking. */
let previewsAllowed = false;

/** Poster inside a browser-window frame. Behind a tap on data-saver connections. */
export function BrowserMock({ project }: { project: Project }) {
  const poster = posterSource(project.poster);
  const [show, setShow] = useState(() => previewsAllowed || !isLowData());

  return (
    <div className="group overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl shadow-black/20">
      <div className="flex h-9 items-center gap-3 border-b border-border bg-surface-2/80 px-3.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-rose-400/80" />
          <span className="size-2.5 rounded-full bg-amber-400/80" />
          <span className="size-2.5 rounded-full bg-emerald-400/80" />
        </span>
        <span className="mx-auto max-w-[70%] truncate rounded-md bg-surface/80 px-3 py-0.5 font-mono text-[0.68rem] text-muted">
          {domainOf(project.live ?? project.repo)}
        </span>
        <span className="w-10" aria-hidden />
      </div>
      {show ? (
        <LazyImage
          {...poster}
          alt={`${project.name} preview`}
          width={1200}
          height={750}
          wrapperClassName="aspect-16/10"
          className="size-full object-cover object-top transition-[object-position,transform] duration-[1400ms] ease-out group-hover:object-[50%_28%]"
        />
      ) : (
        <button
          type="button"
          onClick={() => {
            previewsAllowed = true;
            setShow(true);
          }}
          className="grid aspect-16/10 w-full place-items-center bg-surface-2/40 text-sm font-medium text-muted transition hover:text-fg"
        >
          <span className="inline-flex flex-col items-center gap-2">
            <ImageDown className="size-6 text-accent" aria-hidden />
            Load preview
            <span className="text-xs font-normal">Data saver is on</span>
          </span>
        </button>
      )}
    </div>
  );
}

/** Small poster for the mobile cards. On data-saver connections it is a gradient with the stack's logos instead. */
export function ProjectThumb({ project }: { project: Project }) {
  if (isLowData()) {
    return (
      <span className="relative flex aspect-16/9 items-center justify-center gap-2 overflow-hidden bg-surface-2">
        <span className="absolute inset-0 bg-gradient-accent opacity-15" aria-hidden />
        {project.stack.slice(0, 3).map((id) => (
          <TechGlyph key={id} id={id} size={26} />
        ))}
      </span>
    );
  }
  return (
    <LazyImage
      {...posterSource(project.poster, "(min-width: 640px) 45vw, 50vw")}
      alt=""
      width={1200}
      height={750}
      wrapperClassName="aspect-16/9"
      className="size-full object-cover object-top"
    />
  );
}

/** The written part of a project: tags, story, stack and links. Shared by the desktop panel and the mobile sheet. */
export function ProjectDetails({ project }: { project: Project }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <KindTag kind={project.kind} />
        <span className="text-sm text-muted">{project.sector}</span>
      </div>

      <div>
        <h3 className="font-display text-2xl font-semibold sm:text-3xl">
          {project.name}
        </h3>
        {project.role && <p className="mt-1 label-mono text-accent/90">{project.role}</p>}
        <p className="mt-2 max-w-2xl leading-relaxed text-muted">{project.description}</p>
      </div>

      {project.highlights && (
        <ul
          aria-label={`${project.name} highlights`}
          className="grid gap-2.5 rounded-2xl border border-border bg-surface-2/40 p-4 sm:p-5"
        >
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-muted">
              <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              {highlight}
            </li>
          ))}
        </ul>
      )}

      <ul className="flex flex-wrap gap-1.5" aria-label={`${project.name} technologies`}>
        {project.stack.map((id) => (
          <li key={id}>
            <TechChip id={id} />
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2 pt-1">
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-accent px-5 text-sm font-medium text-accent-fg transition hover:brightness-110"
          >
            Visit live site
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        )}
        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-medium text-muted transition hover:border-accent/50 hover:text-fg"
          >
            <AppIcon icon="mdi:github" width={18} height={18} aria-hidden />
            Source code
          </a>
        )}
      </div>
    </div>
  );
}
