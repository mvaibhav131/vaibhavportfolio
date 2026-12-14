import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { useNavigate } from "react-router";
import {
  CornerDownLeft,
  Download,
  ExternalLink,
  Moon,
  Palette,
  Search,
  Sparkles,
  Sun,
  type LucideIcon,
} from "lucide-react";
import { navItems } from "@/app/nav";
import { Dialog } from "@/components/ui/Dialog";
import { profile, socials } from "@/data/profile";
import { cn } from "@/lib/cn";
import { ACCENTS, resolveDark, useThemeStore } from "@/store/theme";
import { useUiStore } from "@/store/ui";

interface Command {
  id: string;
  label: string;
  hint: string;
  icon: LucideIcon;
  keywords: string;
  run: () => void;
}

export default function CommandPalette() {
  const open = useUiStore((state) => state.paletteOpen);
  const setOpen = useUiStore((state) => state.setPaletteOpen);
  const askAssistant = useUiStore((state) => state.askAssistant);
  const navigate = useNavigate();
  const { mode, setMode, setAccent } = useThemeStore();

  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  const close = () => {
    setOpen(false);
    setQuery("");
    setActive(0);
  };

  const commands = useMemo<Command[]>(() => {
    const go = (path: string) => () => {
      navigate(path);
      close();
    };
    const external = (href: string) => () => {
      window.open(
        href,
        href.startsWith("mailto:") ? "_self" : "_blank",
        "noopener,noreferrer",
      );
      close();
    };
    return [
      ...navItems.map(({ label, path, icon }) => ({
        id: `go-${path}`,
        label: `Go to ${label}`,
        hint: "Navigate",
        icon,
        keywords: `${label} page navigate`,
        run: go(path),
      })),
      {
        id: "theme-toggle",
        label: resolveDark(mode) ? "Switch to light mode" : "Switch to dark mode",
        hint: "Theme",
        icon: resolveDark(mode) ? Sun : Moon,
        keywords: "theme dark light mode appearance toggle",
        run: () => {
          setMode(resolveDark(mode) ? "light" : "dark");
          close();
        },
      },
      ...ACCENTS.map(({ id, label }) => ({
        id: `accent-${id}`,
        label: `Accent: ${label}`,
        hint: "Theme",
        icon: Palette,
        keywords: `accent colour color theme ${label}`,
        run: () => {
          setAccent(id);
          close();
        },
      })),
      {
        id: "resume",
        label: "Open resume",
        hint: "Link",
        icon: Download,
        keywords: "resume cv download pdf",
        run: external(profile.resumeUrl),
      },
      ...socials.map(({ id, name, href }) => ({
        id: `social-${id}`,
        label: `Open ${name}`,
        hint: "Link",
        icon: ExternalLink,
        keywords: `${name} social profile`,
        run: external(href),
      })),
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, navigate, setMode, setAccent]);

  const trimmed = query.trim();
  const filtered = useMemo(() => {
    const needle = trimmed.toLowerCase();
    const matches = needle
      ? commands.filter((command) =>
          `${command.label} ${command.keywords}`.toLowerCase().includes(needle),
        )
      : commands.slice(0, 8);
    // Anything that isn't a command can be asked to the assistant.
    if (needle) {
      matches.push({
        id: "ask-ai",
        label: `Ask AI: “${trimmed}”`,
        hint: "Assistant",
        icon: Sparkles,
        keywords: "",
        run: () => askAssistant(trimmed),
      });
    }
    return matches;
  }, [commands, trimmed, askAssistant]);

  useEffect(() => {
    listRef.current
      ?.querySelector('[data-active="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((value) => (value + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((value) => (value - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      filtered[active]?.run();
    }
  };

  return (
    <Dialog open={open} onClose={close} label="Command palette">
      <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-2xl">
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="size-5 shrink-0 text-muted" aria-hidden />
          <input
            autoFocus
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={
              filtered[active] ? `palette-${filtered[active].id}` : undefined
            }
            aria-label="Search commands or ask a question"
            placeholder="Search, navigate, or ask a question…"
            autoComplete="off"
            className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted/70"
          />
          <kbd className="hidden rounded-md bg-surface-2 px-2 py-1 font-mono text-[0.68rem] text-muted sm:block">
            Esc
          </kbd>
        </div>

        <ul
          id="palette-list"
          role="listbox"
          ref={listRef}
          className="max-h-[50dvh] overflow-y-auto p-2"
        >
          {filtered.map((command, index) => {
            const Icon = command.icon;
            const isActive = index === active;
            return (
              <li
                key={command.id}
                id={`palette-${command.id}`}
                role="option"
                aria-selected={isActive}
                data-active={isActive}
                onMouseMove={() => setActive(index)}
                onClick={command.run}
                className={cn(
                  "flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl px-3 py-2 text-sm",
                  isActive ? "bg-accent/15 text-fg" : "text-muted",
                )}
              >
                <Icon
                  className={cn("size-4 shrink-0", isActive && "text-accent")}
                  aria-hidden
                />
                <span className="min-w-0 flex-1 truncate">{command.label}</span>
                <span className="text-xs text-muted">{command.hint}</span>
                {isActive && (
                  <CornerDownLeft className="size-3.5 text-muted" aria-hidden />
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </Dialog>
  );
}
