import { Home, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { Seo } from "@/components/ui/Seo";
import { useUiStore } from "@/store/ui";

export default function NotFoundPage() {
  const askAssistant = useUiStore((state) => state.askAssistant);
  return (
    <section className="grid min-h-[80dvh] place-items-center pt-24">
      <Seo
        title="Page not found"
        description="This page could not be found."
        path="/404"
      />
      <Container className="text-center">
        <p className="text-gradient font-display text-8xl font-bold sm:text-9xl">404</p>
        <h1 className="mt-4 fluid-h2 font-bold">Lost in the stack?</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Head back home
          or ask my assistant to point you in the right direction.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/" size="lg">
            <Home className="size-4" aria-hidden />
            Back to home
          </Button>
          <Button variant="secondary" size="lg" onClick={() => askAssistant("")}>
            <Sparkles className="size-4 text-accent" aria-hidden />
            Ask my AI
          </Button>
        </div>
      </Container>
    </section>
  );
}
