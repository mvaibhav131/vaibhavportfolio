import { NavLink } from "react-router";
import { AppIcon } from "@/components/ui/AppIcon";
import { FileText, MoreHorizontal, Sparkles } from "lucide-react";
import { navItems } from "@/app/nav";
import { Dialog } from "@/components/ui/Dialog";
import { profile, socials } from "@/data/profile";
import { cn } from "@/lib/cn";
import { useUiStore } from "@/store/ui";
import { ThemeControls } from "./ThemeControls";

/** Mobile-only: thumb-reachable tab bar plus a bottom sheet for everything else. */
export function MobileNav() {
  const menuOpen = useUiStore((state) => state.menuOpen);
  const setMenuOpen = useUiStore((state) => state.setMenuOpen);
  const askAssistant = useUiStore((state) => state.askAssistant);

  const primary = navItems.filter((item) => item.primary);
  const secondary = navItems.filter((item) => !item.primary);

  return (
    <>
      <nav
        aria-label="Primary mobile"
        className="fixed inset-x-0 bottom-0 z-40 px-3 pb-3 pb-safe lg:hidden"
      >
        <ul className="mx-auto grid max-w-md grid-cols-5 rounded-3xl p-1.5 shadow-card glass">
          {primary.map(({ label, path, icon: NavIcon }) => (
            <li key={path}>
              <NavLink
                to={path}
                end={path === "/"}
                className={({ isActive }) =>
                  cn(
                    "flex h-14 flex-col items-center justify-center gap-0.5 rounded-2xl text-[0.68rem] font-medium transition",
                    isActive ? "text-fg" : "text-muted",
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={cn(
                        "grid h-7 w-12 place-items-center rounded-full transition-colors duration-200",
                        isActive ? "bg-accent/20 text-accent" : "active:bg-surface-2",
                      )}
                    >
                      <NavIcon
                        className="size-5"
                        strokeWidth={isActive ? 2.4 : 1.9}
                        aria-hidden
                      />
                    </span>
                    {label}
                  </>
                )}
              </NavLink>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-haspopup="dialog"
              className="flex h-14 w-full flex-col items-center justify-center gap-0.5 rounded-2xl text-[0.68rem] font-medium text-muted"
            >
              <span className="grid h-7 w-12 place-items-center rounded-full active:bg-surface-2">
                <MoreHorizontal className="size-5" strokeWidth={1.9} aria-hidden />
              </span>
              More
            </button>
          </li>
        </ul>
      </nav>

      <Dialog
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        label="Menu"
        variant="sheet"
      >
        <div className="max-h-[88dvh] overflow-y-auto rounded-t-3xl border-t border-border bg-surface p-5 pb-safe">
          <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-border" aria-hidden />

          <div className="grid grid-cols-2 gap-3">
            {secondary.map(({ label, path, icon: NavIcon }) => (
              <NavLink
                key={path}
                to={path}
                onClick={() => setMenuOpen(false)}
                className="flex h-14 items-center gap-3 rounded-2xl border border-border bg-surface-2/60 px-4 text-sm font-medium"
              >
                <NavIcon className="size-5 text-accent" aria-hidden />
                {label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={() => askAssistant("")}
              className="flex h-14 items-center gap-3 rounded-2xl border border-border bg-surface-2/60 px-4 text-sm font-medium"
            >
              <Sparkles className="size-5 text-accent" aria-hidden />
              Ask my AI
            </button>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 items-center gap-3 rounded-2xl border border-border bg-surface-2/60 px-4 text-sm font-medium"
            >
              <FileText className="size-5 text-accent" aria-hidden />
              Resume
            </a>
          </div>

          <ThemeControls className="mt-6" />

          <ul className="mt-6 flex flex-wrap justify-center gap-2">
            {socials.map(({ id, name, href, icon }) => (
              <li key={id}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="grid size-11 place-items-center rounded-full border border-border bg-surface-2/60 text-muted"
                >
                  <AppIcon icon={icon} width={20} height={20} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Dialog>
    </>
  );
}
