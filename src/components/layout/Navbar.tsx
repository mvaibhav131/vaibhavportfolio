import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { Download, Search } from "lucide-react";
import { navItems } from "@/app/nav";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Tooltip } from "@/components/ui/Tooltip";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";
import { useUiStore } from "@/store/ui";
import { ThemeMenu } from "./ThemeMenu";
import { ThemeQuickToggle } from "./ThemeQuickToggle";

function shortcutLabel(): string {
  return /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘K" : "Ctrl K";
}

/**
 * Floating island with a fixed width. Large screens get a centred, segmented link group;
 * small screens use the bottom tab bar. Scrolling only adds a shadow, the bar never resizes.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const setPaletteOpen = useUiStore((state) => state.setPaletteOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      {/* Fades page content out above and behind the bar, so no cut-off text peeks out around it. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-bg from-55% to-transparent sm:h-28"
      />
      <nav
        aria-label="Primary"
        className={cn(
          "relative mx-auto flex w-full max-w-6xl items-center justify-between gap-2 rounded-full p-2 pl-2.5 glass-bar transition-shadow duration-500 sm:pl-3 lg:grid lg:grid-cols-[1fr_auto_1fr]",
          scrolled && "shadow-card",
        )}
      >
        <Link
          to="/"
          className="group flex items-center gap-2.5 justify-self-start rounded-full pr-2"
          aria-label={`${profile.name} - home`}
        >
          <Logo className="size-9 transition duration-300 group-hover:scale-105 group-hover:-rotate-6" />
          <span className="font-display text-base font-bold tracking-tight whitespace-nowrap">
            {profile.name}
          </span>
        </Link>

        <ul className="hidden items-center gap-0.5 rounded-full bg-surface-2/60 p-1 ring-1 ring-border lg:flex">
          {navItems.map(({ label, path, icon: NavIcon }) => (
            <li key={path}>
              <NavLink
                to={path}
                end={path === "/"}
                className={({ isActive }) =>
                  cn(
                    "group flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-bg text-fg shadow-[0_0_22px_-8px_var(--accent)] ring-1 ring-accent/40"
                      : "text-muted hover:bg-surface/70 hover:text-fg",
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <NavIcon
                      className={cn(
                        "hidden size-4 transition-colors xl:block",
                        isActive ? "text-accent" : "group-hover:text-accent",
                      )}
                      aria-hidden
                    />
                    <span className="whitespace-nowrap">{label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-end gap-1 lg:justify-self-end">
          <Tooltip label={`Search · ${shortcutLabel()}`} side="bottom">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="grid size-10 place-items-center rounded-full text-muted transition hover:bg-surface-2/70 hover:text-fg"
            >
              <Search className="size-5" aria-hidden />
            </button>
          </Tooltip>
          <div className="hidden lg:block">
            <ThemeMenu />
          </div>
          <ThemeQuickToggle />
          <Tooltip label="Open resume" side="bottom" className="hidden sm:inline-flex">
            <Button href={profile.resumeUrl} size="sm">
              <Download className="size-4" aria-hidden />
              Resume
            </Button>
          </Tooltip>
        </div>

        <ScrollProgress />
      </nav>
    </header>
  );
}
