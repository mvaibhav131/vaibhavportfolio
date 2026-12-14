import { Link } from "react-router";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { imageUrl } from "@/lib/assets";
import { formatDuration, formatPeriod } from "@/lib/format";

export function About() {
  const current = experience.find((item) => item.end === "present");
  const logo = current ? imageUrl(current.logo) : undefined;

  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About"
        title="Engineer by craft, product thinker by habit"
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-4 text-base leading-relaxed text-muted sm:text-lg">
          {profile.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>

        <Reveal delay={0.1}>
          <Card className="space-y-5 p-6">
            {current && (
              <div>
                <p className="mb-3 text-xs font-semibold tracking-wider text-accent uppercase">
                  Currently
                </p>
                <div className="flex items-center gap-4">
                  {logo && (
                    <img
                      src={logo}
                      alt=""
                      width={48}
                      height={48}
                      loading="lazy"
                      className="size-12 shrink-0 rounded-xl bg-white object-contain p-1.5"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="truncate font-display font-semibold">{current.role}</p>
                    <p className="truncate text-sm text-muted">
                      {current.company} · {formatDuration(current.start, current.end)}
                    </p>
                    <p className="text-xs text-muted">
                      {formatPeriod(current.start, current.end)}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <ul className="space-y-3 border-t border-border pt-5 text-sm text-muted">
              <li className="flex items-center gap-3">
                <MapPin className="size-4 shrink-0 text-accent" aria-hidden />
                {profile.location}
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-4 shrink-0 text-accent" aria-hidden />
                <a
                  className="break-all transition hover:text-fg"
                  href={`mailto:${profile.email}`}
                >
                  {profile.email}
                </a>
              </li>
            </ul>

            <Link
              to="/experience"
              className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
            >
              Full experience
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
