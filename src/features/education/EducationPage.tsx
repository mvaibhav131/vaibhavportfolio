import { AppIcon } from "@/components/ui/AppIcon";
import { ArrowUpRight, BookOpen, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { PageHeader, Section, SectionHeading } from "@/components/ui/Section";
import { Seo } from "@/components/ui/Seo";
import { certifications, degrees, profileSites, publications } from "@/data/education";
import { imageUrl } from "@/lib/assets";

function LogoTile({
  file,
  alt,
  size = "md",
}: {
  file: string;
  alt: string;
  size?: "md" | "lg";
}) {
  const src = imageUrl(file);
  return (
    <div
      className={`grid shrink-0 place-items-center overflow-hidden rounded-2xl bg-white p-2 shadow-sm ${size === "lg" ? "size-16" : "size-12"}`}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="size-full object-contain"
        />
      ) : (
        <BookOpen className="size-6 text-neutral-500" aria-hidden />
      )}
    </div>
  );
}

export default function EducationPage() {
  return (
    <>
      <Seo
        title="Education"
        path="/education"
        description="Education, certifications, coding profiles and publications of Vaibhav More."
      />
      <PageHeader
        eyebrow="Education"
        title="Learning that shaped how I build"
        description="Formal engineering education, hands-on bootcamp training, certifications and published research."
      />

      <Section className="pt-4">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {degrees.map((degree, index) => (
            <Reveal key={degree.id} delay={index * 0.08} className="h-full">
              <Card className="flex h-full flex-col gap-4 p-6">
                <div className="flex items-start gap-4">
                  <LogoTile
                    file={degree.logo}
                    alt={`${degree.institution} logo`}
                    size="lg"
                  />
                  <div className="min-w-0">
                    <h2 className="font-display text-xl font-semibold">{degree.title}</h2>
                    <a
                      href={degree.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
                    >
                      {degree.institution}
                      <ExternalLink className="size-3.5" aria-hidden />
                    </a>
                    <p className="mt-0.5 text-sm text-muted">{degree.period}</p>
                  </div>
                </div>
                <ul className="space-y-2.5">
                  {degree.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-3 text-sm leading-relaxed text-muted"
                    >
                      <span
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient-accent"
                        aria-hidden
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Certifications" title="Credentials & courses" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((certificate, index) => (
            <li key={certificate.id}>
              <Reveal delay={(index % 3) * 0.06} className="h-full">
                <a
                  href={certificate.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block h-full"
                >
                  <Card interactive className="flex h-full items-center gap-4 p-4">
                    <LogoTile
                      file={certificate.logo}
                      alt={`${certificate.issuer} logo`}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-display leading-snug font-semibold">
                        {certificate.title}
                      </p>
                      <p className="text-sm text-muted">{certificate.issuer}</p>
                    </div>
                    <ArrowUpRight
                      className="size-5 shrink-0 text-muted transition group-hover:text-accent"
                      aria-hidden
                    />
                  </Card>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Research"
          title="Publications"
          description="Papers I've worked on and published."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {publications.map((publication, index) => (
            <Reveal key={publication.id} delay={index * 0.08} className="h-full">
              <Card interactive className="flex h-full flex-col gap-3 p-6">
                <p className="text-xs font-semibold tracking-wide text-accent uppercase">
                  Paper · {publication.year}
                </p>
                <h3 className="font-display text-lg leading-snug font-semibold">
                  {publication.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {publication.description}
                </p>
                <a
                  href={publication.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-accent hover:underline"
                >
                  Read paper
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Profiles" title="Find me around the web" />
        <Reveal>
          <ul className="flex flex-wrap gap-3">
            {profileSites.map((site) => (
              <li key={site.name}>
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2.5 rounded-full border border-fg/20 bg-surface-2 px-5 text-sm font-medium text-fg/85 shadow-sm transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  <AppIcon
                    icon={site.icon}
                    width={20}
                    height={20}
                    className="text-accent"
                    aria-hidden
                  />
                  {site.name}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>
    </>
  );
}
