import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router";
import { ArrowUp, RotateCcw, Sparkles, Square, X } from "lucide-react";
import { Dialog } from "@/components/ui/Dialog";
import { Tooltip } from "@/components/ui/Tooltip";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";
import { useUiStore } from "@/store/ui";
import { suggestFollowUps } from "./answer";
import { useAssistant } from "./useAssistant";

function MessageBubble({
  role,
  content,
  pending,
  links,
  onNavigate,
}: {
  role: "user" | "assistant";
  content: string;
  pending?: boolean;
  links?: { label: string; href: string }[];
  onNavigate: () => void;
}) {
  const isUser = role === "user";
  return (
    <div className={cn("flex gap-2.5", isUser && "justify-end")}>
      {!isUser && (
        <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-gradient-accent text-accent-fg">
          <Sparkles className="size-3.5" aria-hidden />
        </span>
      )}
      <div className={cn("max-w-[85%] space-y-2", isUser && "text-right")}>
        <div
          className={cn(
            "inline-block rounded-2xl px-4 py-2.5 text-left text-sm leading-relaxed whitespace-pre-line",
            isUser
              ? "rounded-br-md bg-gradient-accent text-accent-fg"
              : "rounded-bl-md bg-surface-2 text-fg",
          )}
        >
          {content || (
            <span className="inline-flex gap-1 py-1" aria-label="Assistant is typing">
              {[0, 1, 2].map((dot) => (
                <span
                  key={dot}
                  className="size-1.5 animate-bounce rounded-full bg-muted"
                  style={{ animationDelay: `${dot * 120}ms` }}
                />
              ))}
            </span>
          )}
          {pending && content && (
            <span className="ml-0.5 inline-block animate-blink">▍</span>
          )}
        </div>
        {!pending && links && links.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {links.map((link) => {
              const internal = link.href.startsWith("/");
              const classes =
                "border-border text-accent hover:bg-accent/10 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition";
              return (
                <li key={link.href}>
                  {internal ? (
                    <Link to={link.href} className={classes} onClick={onNavigate}>
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className={classes}
                      {...(link.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function AssistantPanel() {
  const open = useUiStore((state) => state.assistantOpen);
  const setOpen = useUiStore((state) => state.setAssistantOpen);
  const draft = useUiStore((state) => state.assistantDraft);
  const clearDraft = useUiStore((state) => state.clearDraft);

  const { messages, busy, send, stop, reset, mode } = useAssistant();
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus the field on desktop only; on touch devices it would pop the keyboard over the chat.
  useEffect(() => {
    if (open && window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus();
  }, [open]);

  // A question handed over from the command palette is sent as soon as the panel opens.
  useEffect(() => {
    if (open && draft) {
      void send(draft);
      clearDraft();
    }
  }, [open, draft, send, clearDraft]);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    void send(input);
    setInput("");
  };

  const asked = messages
    .filter((message) => message.role === "user")
    .map((message) => message.content);
  const followUps = suggestFollowUps(asked, 3);

  return (
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      label="Portfolio assistant"
      variant="sheet"
      className="md:inset-x-auto md:right-6 md:bottom-6 md:w-[26rem] md:max-w-[26rem]"
    >
      <div className="flex h-[min(85dvh,40rem)] flex-col overflow-hidden rounded-t-3xl border border-border bg-surface md:rounded-3xl">
        <header className="flex items-center gap-3 border-b border-border px-4 py-3">
          <span className="grid size-10 place-items-center rounded-full bg-gradient-accent text-accent-fg">
            <Sparkles className="size-5" aria-hidden />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-base leading-tight font-semibold">
              Ask {profile.firstName}&apos;s AI
            </h2>
            <p className="text-xs text-muted">
              {mode === "ai"
                ? "Live AI · grounded in this portfolio"
                : "Smart search · grounded in this portfolio"}
            </p>
          </div>
          {messages.length > 0 && (
            <Tooltip label="Clear chat" side="bottom">
              <button
                type="button"
                onClick={reset}
                aria-label="Clear conversation"
                className="grid size-10 place-items-center rounded-full text-muted transition hover:bg-surface-2 hover:text-fg"
              >
                <RotateCcw className="size-4" aria-hidden />
              </button>
            </Tooltip>
          )}
          <Tooltip label="Close" side="bottom">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="grid size-10 place-items-center rounded-full text-muted transition hover:bg-surface-2 hover:text-fg"
            >
              <X className="size-5" aria-hidden />
            </button>
          </Tooltip>
        </header>

        <div
          ref={listRef}
          role="log"
          aria-live="polite"
          className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
        >
          {messages.length === 0 && (
            <div className="space-y-2 py-2">
              <p className="font-display text-lg font-semibold">
                Hi, I&apos;m here to help 👋
              </p>
              <p className="text-sm leading-relaxed text-muted">
                Ask me anything about {profile.firstName}&apos;s experience, skills and
                projects. Answers come straight from this portfolio.
              </p>
            </div>
          )}
          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              role={message.role}
              content={message.content}
              pending={message.pending}
              links={message.links}
              onNavigate={() => setOpen(false)}
            />
          ))}
        </div>

        <div className="space-y-3 border-t border-border p-3">
          {!busy && (
            <ul className="-mx-1 scrollbar-none flex gap-2 overflow-x-auto px-1 pb-0.5">
              {followUps.map((suggestion) => (
                <li key={suggestion} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => void send(suggestion)}
                    className="h-9 rounded-full border border-border bg-surface-2/60 px-3.5 text-xs font-medium whitespace-nowrap text-muted transition hover:border-accent/50 hover:text-fg"
                  >
                    {suggestion}
                  </button>
                </li>
              ))}
            </ul>
          )}

          <form onSubmit={submit} className="flex items-center gap-2">
            <label htmlFor="assistant-input" className="sr-only">
              Your question
            </label>
            <input
              id="assistant-input"
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={500}
              placeholder="Ask about skills, projects, experience…"
              autoComplete="off"
              enterKeyHint="send"
              className="h-12 min-w-0 flex-1 rounded-full border border-border bg-surface-2/60 px-5 text-base outline-none placeholder:text-muted/70 focus:border-accent focus:ring-4 focus:ring-accent/25"
            />
            {busy ? (
              <button
                type="button"
                onClick={stop}
                aria-label="Stop generating"
                className="grid size-12 shrink-0 place-items-center rounded-full bg-surface-2 text-fg"
              >
                <Square className="size-4 fill-current" aria-hidden />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send question"
                className="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-accent text-accent-fg transition disabled:opacity-40"
              >
                <ArrowUp className="size-5" aria-hidden />
              </button>
            )}
          </form>
          <p className="pb-safe text-center text-[0.68rem] text-muted">
            AI can make mistakes — double-check important details.
          </p>
        </div>
      </div>
    </Dialog>
  );
}
