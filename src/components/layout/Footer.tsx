import { Link } from "react-router";
import { MapPin } from "lucide-react";
import { navItems } from "@/app/nav";
import { AppIcon } from "@/components/ui/AppIcon";
import { Container } from "@/components/ui/Section";
import { Tooltip } from "@/components/ui/Tooltip";
import { profile, socials } from "@/data/profile";

export function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden border-t border-border">
      <Container className="grid grid-cols-1 gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <p className="font-display text-xl font-bold">
            <span className="text-gradient">{profile.name}</span>
          </p>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            {profile.role} building scalable products and agentic AI systems. Say hello —
            I reply within a day.
          </p>
          <p className="flex items-center gap-2 text-sm text-muted">
            <MapPin className="size-4 text-accent" aria-hidden />
            {profile.location}
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="mb-3 label-mono text-fg/60">Explore</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm md:grid-cols-1">
            {navItems.map(({ label, path }) => (
              <li key={path}>
                <Link
                  to={path}
                  className="font-medium text-fg/75 transition hover:text-accent"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-3 label-mono text-fg/60">Connect</p>
          <ul className="flex flex-wrap gap-2.5">
            {socials.map(({ id, name, href, icon }) => (
              <li key={id}>
                <Tooltip label={name}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="grid size-11 place-items-center rounded-full border border-fg/20 bg-surface-2 text-fg shadow-sm transition hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-accent-fg"
                  >
                    <AppIcon icon={icon} width={20} height={20} aria-hidden />
                  </a>
                </Tooltip>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <p
        aria-hidden
        className="pointer-events-none mb-4 text-gradient text-center font-display text-[clamp(2.5rem,11.5vw,12rem)] leading-none font-bold tracking-normal opacity-30 select-none dark:opacity-40"
      >
        {profile.name.toUpperCase()}
      </p>

      {/* On mobile the bar also reserves room for the fixed tab bar (about 70px) plus a small gap. */}
      <div className="relative border-t border-border bg-bg/70">
        <Container className="pt-4 pr-20 pb-[calc(5.5rem+env(safe-area-inset-bottom))] text-xs text-fg/65 lg:py-5 lg:pr-8">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </Container>
      </div>
    </footer>
  );
}
