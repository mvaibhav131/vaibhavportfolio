import { useState } from "react";
import { ArrowRight, FileText, Sparkles, UserRound } from "lucide-react";
import { AppIcon } from "@/components/ui/AppIcon";
import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { Container } from "@/components/ui/Section";
import { TechGlyph } from "@/components/ui/Tech";
import { Tooltip } from "@/components/ui/Tooltip";
import { experience } from "@/data/experience";
import { pullRequests } from "@/data/opensource";
import { profile, socials } from "@/data/profile";
import { getTech } from "@/data/tech";
import { projects } from "@/data/projects";
import { useLocalTime } from "@/hooks/useLocalTime";
import { useTypewriter } from "@/hooks/useTypewriter";
import { imageUrl } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { getCompanies } from "@/lib/stats";
import { AiMarquee } from "./AiMarquee";
import { AskBar } from "./AskBar";

const photoFile = "vaibhavmore_hd.png";

const heroSocialIds = ["github", "linkedin", "email", "youtube", "gitlab", "twitter"];
const heroSocials = heroSocialIds.flatMap((id) => socials.find((s) => s.id === id) ?? []);

const orbit = [
  { id: "claude", position: "-top-3 -left-5", size: "size-14", glyph: 32, delay: "0s" },
  {
    id: "aws",
    position: "top-[6%] -right-5",
    size: "size-11",
    glyph: 24,
    delay: "0.7s",
  },
  {
    id: "react",
    position: "top-[44%] -right-6",
    size: "size-11",
    glyph: 24,
    delay: "1.4s",
  },
  {
    id: "langchain",
    position: "-bottom-2 right-[8%]",
    size: "size-11",
    glyph: 24,
    delay: "2.1s",
  },
  {
    id: "cursor",
    position: "bottom-[10%] -left-6",
    size: "size-11",
    glyph: 24,
    delay: "0.9s",
  },
  { id: "mcp", position: "top-[42%] -left-6", size: "size-11", glyph: 22, delay: "1.7s" },
] as const;

const MAX_RETRIES = 3;

/** The photo never degrades to initials: a failed download is retried, then a neutral silhouette is shown. */
function Portrait() {
  const src = imageUrl(photoFile);
  const [attempt, setAttempt] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const gaveUp = !src || attempt >= MAX_RETRIES;

  return (
    <div className="relative size-full bg-surface-2">
      {!loaded && <span className="absolute inset-0 skeleton" aria-hidden />}
      {gaveUp ? (
        <UserRound
          className="absolute inset-[20%] size-3/5 text-muted"
          strokeWidth={1.2}
          aria-label={profile.name}
        />
      ) : (
        <img
          key={attempt}
          ref={(node) => {
            // Cached images can finish before React attaches onLoad.
            if (node?.complete && node.naturalWidth > 0) setLoaded(true);
          }}
          src={attempt ? `${src}?retry=${attempt}` : src}
          alt={`Portrait of ${profile.name}`}
          width={448}
          height={448}
          fetchPriority="high"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setTimeout(() => setAttempt((n) => n + 1), 700 * (attempt + 1))}
          className={cn(
            "size-full object-cover object-top transition-opacity duration-500",
            loaded ? "opacity-100" : "opacity-0",
          )}
        />
      )}
    </div>
  );
}

function ProfileTile() {
  const time = useLocalTime();
  return (
    <div className="tile order-first flex animate-fade-up flex-col gap-4 p-5 [animation-delay:80ms] sm:p-6 lg:order-none lg:col-span-4">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 label-mono text-muted">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping-slow rounded-full bg-emerald-400/70" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          Pune · {time} IST
        </span>
      </div>

      {/* The portrait area absorbs spare height, so the tile never ends in dead space. */}
      <div className="grid flex-1 place-items-center py-2">
        <div className="relative aspect-square w-full max-w-52 sm:max-w-64 lg:max-w-76">
          <div
            className="absolute -inset-3 rounded-full bg-gradient-accent opacity-40 blur-2xl"
            aria-hidden
          />
          <div className="relative size-full rounded-full bg-gradient-accent p-[3px]">
            <div className="size-full overflow-hidden rounded-full bg-surface">
              <Portrait />
            </div>
          </div>
          {orbit.map(({ id, position, size, glyph, delay }) => (
            <Tooltip
              key={id}
              label={getTech(id).label}
              className={cn("absolute", position)}
            >
              <span
                style={{ animationDelay: delay }}
                className={cn(
                  "grid animate-float place-items-center rounded-2xl shadow-card glass",
                  size,
                )}
              >
                <TechGlyph id={id} size={glyph} />
              </span>
            </Tooltip>
          ))}
        </div>
      </div>

      <div className="space-y-3 text-center">
        <div className="max-lg:hidden">
          <p className="font-display text-lg leading-tight font-semibold">
            {profile.name}
          </p>
          <p className="mt-0.5 text-sm text-muted">{profile.role}</p>
        </div>

        <ul className="flex flex-wrap justify-center gap-2" aria-label="Social links">
          {heroSocials.map(({ id, name, href, icon }) => (
            <li key={id}>
              <Tooltip label={name}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="grid size-10 place-items-center rounded-full border border-fg/20 text-fg/80 transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  <AppIcon icon={icon} width={18} height={18} aria-hidden />
                </a>
              </Tooltip>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Hero() {
  const role = useTypewriter(profile.roles);
  const current = experience.find((item) => item.end === "present");
  const logo = current ? imageUrl(current.logo) : undefined;

  return (
    <section className="pt-24 pb-6 sm:pt-28 lg:pt-32">
      <Container className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="tile flex animate-fade-up flex-col justify-between gap-7 p-6 sm:p-9 lg:col-span-8">
          <div>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface-2/50 py-1.5 pr-4 pl-3 text-sm text-muted">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping-slow rounded-full bg-emerald-400/70" />
                <span className="relative inline-flex size-2.5 rounded-full bg-emerald-400" />
              </span>
              {profile.availability}
            </p>

            <h1 className="mt-5 text-[clamp(2.6rem,1.2rem+5.4vw,4.75rem)] leading-[1.02] font-bold tracking-tight">
              <span className="mb-2 block label-mono font-normal tracking-[0.2em] text-muted">
                Hi, I&apos;m
              </span>
              <span className="text-gradient">{profile.name}</span>
            </h1>

            <p className="mt-3 min-h-8 font-display text-lg text-muted sm:text-2xl">
              <span className="text-fg">{role}</span>
              <span
                className="ml-0.5 inline-block h-5 w-0.5 translate-y-0.5 animate-blink bg-accent sm:h-6"
                aria-hidden
              />
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {profile.tagline}
            </p>
          </div>

          <div className="space-y-5">
            <AskBar />
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/projects" size="lg">
                View my work
                <ArrowRight className="size-4" aria-hidden />
              </Button>
              <Button href={profile.resumeUrl} variant="secondary" size="lg">
                <FileText className="size-4" aria-hidden />
                Resume
              </Button>
            </div>
          </div>
        </div>

        <ProfileTile />

        <div className="tile animate-fade-up py-5 [animation-delay:160ms] lg:col-span-4">
          <p className="flex items-center gap-2 px-6 label-mono text-muted">
            <Sparkles className="size-3.5 text-accent" aria-hidden />
            Agentic AI stack
          </p>
          <AiMarquee />
        </div>

        <div className="tile flex animate-fade-up items-end justify-between gap-4 p-5 [animation-delay:220ms] sm:p-6 lg:col-span-4">
          <div>
            <p className="label-mono text-muted">Experience</p>
            <p className="mt-2 font-display text-6xl leading-none font-bold">
              <CountUp
                value={profile.yearsOfExperience}
                suffix="+"
                className="text-gradient"
              />
              <span className="ml-1.5 text-xl font-medium text-fg">yrs</span>
            </p>
          </div>
          <ul className="space-y-1 text-right text-sm text-muted">
            <li>
              <b className="font-semibold text-fg">{projects.length}</b> projects
            </li>
            <li>
              <b className="font-semibold text-fg">{getCompanies().length}</b> companies
            </li>
            <li>
              <b className="font-semibold text-fg">{pullRequests.merged}</b> PRs merged
            </li>
          </ul>
        </div>

        <div className="tile animate-fade-up p-5 [animation-delay:280ms] sm:p-6 lg:col-span-4">
          <p className="label-mono text-muted">Now</p>
          {current && (
            <div className="mt-3 flex items-center gap-3">
              {logo && (
                <img
                  src={logo}
                  alt=""
                  width={44}
                  height={44}
                  loading="lazy"
                  className="size-11 shrink-0 rounded-xl bg-white object-contain p-1.5"
                />
              )}
              <div className="min-w-0">
                <p className="truncate leading-tight font-medium">{current.role}</p>
                <p className="truncate text-sm text-muted">@ {current.company}</p>
              </div>
            </div>
          )}
          <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
            <Sparkles className="size-3.5 text-accent" aria-hidden />
            AI-first with
            {(["cursor", "copilot", "claude"] as const).map((id) => (
              <TechGlyph key={id} id={id} size={16} />
            ))}
          </p>
        </div>
      </Container>
    </section>
  );
}
