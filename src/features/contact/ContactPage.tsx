import { useState } from "react";
import { AppIcon } from "@/components/ui/AppIcon";
import { BookOpen, Check, Copy, Mail, MapPin } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Container, PageHeader } from "@/components/ui/Section";
import { Seo } from "@/components/ui/Seo";
import { Tooltip } from "@/components/ui/Tooltip";
import { profile, socials } from "@/data/profile";
import { ContactForm } from "./ContactForm";

function CopyEmail() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <Tooltip label={copied ? "Copied!" : "Copy email"}>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Email copied" : "Copy email address"}
        className="grid size-10 shrink-0 place-items-center rounded-full text-muted transition hover:bg-surface-2 hover:text-fg"
      >
        {copied ? (
          <Check className="size-4 text-emerald-700 dark:text-emerald-400" aria-hidden />
        ) : (
          <Copy className="size-4" aria-hidden />
        )}
      </button>
    </Tooltip>
  );
}

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact"
        path="/contact"
        description="Get in touch with Vaibhav More about projects, roles or collaboration."
      />
      <PageHeader
        eyebrow="Contact"
        title="Let's talk about your next idea"
        description="Discuss a project, a role, or just say hi. I typically reply within 24 hours."
      />

      <Container className="grid grid-cols-1 gap-6 pb-8 lg:grid-cols-[1fr_1.25fr]">
        <Reveal className="space-y-4">
          <Card className="flex items-center gap-4 p-4 sm:p-5">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent/15 text-accent">
              <Mail className="size-5" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold tracking-wide text-muted uppercase">
                Email
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="block truncate text-sm font-medium hover:underline sm:text-base"
              >
                {profile.email}
              </a>
            </div>
            <CopyEmail />
          </Card>

          <Card className="flex items-center gap-4 p-4 sm:p-5">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent/15 text-accent">
              <MapPin className="size-5" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-wide text-muted uppercase">
                Location
              </p>
              <a
                href={profile.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm font-medium hover:underline sm:text-base"
              >
                {profile.location}
              </a>
            </div>
          </Card>

          <Card className="flex items-center gap-4 p-4 sm:p-5">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent/15 text-accent">
              <BookOpen className="size-5" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-wide text-muted uppercase">
                Writing
              </p>
              <a
                href={profile.blogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm font-medium hover:underline sm:text-base"
              >
                Read my articles on Medium
              </a>
            </div>
          </Card>

          <ul className="flex flex-wrap gap-2 pt-2" aria-label="Social links">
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
        </Reveal>

        <Reveal delay={0.08}>
          <Card className="p-5 sm:p-8">
            <h2 className="mb-6 font-display text-xl font-semibold">Send a message</h2>
            <ContactForm />
          </Card>
        </Reveal>
      </Container>
    </>
  );
}
