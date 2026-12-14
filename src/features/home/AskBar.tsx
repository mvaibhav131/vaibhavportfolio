import { useState } from "react";
import { ArrowUp, Sparkles } from "lucide-react";
import { useUiStore } from "@/store/ui";

const prompts = [
  "What does he build with AI?",
  "Which AI tools does he use?",
  "Architecture & leadership?",
];

/** Search-style prompt box: the fastest way into the AI assistant from the hero. */
export function AskBar() {
  const askAssistant = useUiStore((state) => state.askAssistant);
  const [value, setValue] = useState("");

  return (
    <div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          askAssistant(value.trim());
          setValue("");
        }}
        className="relative"
      >
        <label htmlFor="hero-ask" className="sr-only">
          Ask my AI assistant a question
        </label>
        <Sparkles
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-accent"
          aria-hidden
        />
        <input
          id="hero-ask"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          maxLength={200}
          autoComplete="off"
          enterKeyHint="send"
          placeholder="Ask my AI anything about Vaibhav…"
          className="h-14 w-full rounded-full border border-border bg-surface/80 pr-16 pl-12 text-base transition outline-none placeholder:text-muted/70 focus:border-accent focus:ring-4 focus:ring-accent/20"
        />
        <button
          type="submit"
          aria-label="Ask the assistant"
          className="absolute top-1/2 right-1.5 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-gradient-accent text-accent-fg transition hover:brightness-110 active:scale-95"
        >
          <ArrowUp className="size-5" aria-hidden />
        </button>
      </form>

      <ul className="mt-3 flex flex-wrap gap-2">
        {prompts.map((prompt) => (
          <li key={prompt}>
            <button
              type="button"
              onClick={() => askAssistant(prompt)}
              className="h-9 rounded-full border border-border bg-surface-2/50 px-3.5 text-xs font-medium text-muted transition hover:border-accent/50 hover:text-fg"
            >
              {prompt}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
