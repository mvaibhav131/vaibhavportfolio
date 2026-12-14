import { Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { profile } from "@/data/profile";
import { useUiStore } from "@/store/ui";

export function CtaBanner() {
  const askAssistant = useUiStore((state) => state.askAssistant);
  return (
    <Section>
      <Reveal>
        <div className="relative overflow-hidden rounded-4xl px-6 py-12 text-center shadow-card glass sm:px-12 sm:py-16">
          <div
            className="absolute -top-24 left-1/2 h-48 w-2/3 -translate-x-1/2 rounded-full bg-gradient-accent opacity-30 blur-3xl"
            aria-hidden
          />
          <h2 className="relative fluid-h2 font-bold">
            Let&apos;s build something{" "}
            <span className="text-gradient">great together</span>
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-base text-muted sm:text-lg">
            Have a project, role or idea in mind? My inbox is always open — or ask my AI
            assistant anything about my work first.
          </p>
          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/contact" size="lg">
              <Mail className="size-4" aria-hidden />
              Get in touch
            </Button>
            <Button variant="secondary" size="lg" onClick={() => askAssistant("")}>
              <Sparkles className="size-4 text-accent" aria-hidden />
              Ask my AI
            </Button>
            <Button href={`mailto:${profile.email}`} variant="ghost" size="lg">
              {profile.email}
            </Button>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
