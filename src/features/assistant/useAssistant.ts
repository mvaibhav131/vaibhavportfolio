import { useCallback, useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { answerLocally } from "./answer";
import type { AssistantLink } from "./knowledge";
import { isRemoteEnabled, streamRemoteAnswer, type ChatTurn } from "./remote";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  links?: AssistantLink[];
  pending?: boolean;
}

const MAX_HISTORY = 8;
const STORAGE_KEY = "portfolio-assistant-v1";

let counter = 0;
const nextId = () => `m${Date.now().toString(36)}${counter++}`;

function loadHistory(): ChatMessage[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as ChatMessage[]) : [];
    return parsed.map((message) => ({ ...message, pending: false }));
  } catch {
    return [];
  }
}

export function useAssistant() {
  const reduceMotion = usePrefersReducedMotion();
  const [messages, setMessages] = useState<ChatMessage[]>(loadHistory);
  const [busy, setBusy] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(messages.filter((message) => !message.pending).slice(-20)),
      );
    } catch {
      /* storage unavailable - history just won't persist */
    }
  }, [messages]);

  const patch = useCallback((id: string, update: Partial<ChatMessage>) => {
    setMessages((current) =>
      current.map((message) => (message.id === id ? { ...message, ...update } : message)),
    );
  }, []);

  const stop = useCallback(() => {
    abortRef.current?.abort();
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
    setBusy(false);
    setMessages((current) => current.map((message) => ({ ...message, pending: false })));
  }, []);

  useEffect(() => stop, [stop]);

  /** Reveals a ready-made answer word by word so local replies feel like a stream. */
  const typeOut = useCallback(
    (id: string, text: string, links: AssistantLink[]) =>
      new Promise<void>((resolve) => {
        if (reduceMotion) {
          patch(id, { content: text, links, pending: false });
          resolve();
          return;
        }
        const words = text.split(/(\s+)/);
        let shown = 0;
        timerRef.current = setInterval(() => {
          shown = Math.min(words.length, shown + 3);
          patch(id, {
            content: words.slice(0, shown).join(""),
            pending: shown < words.length,
          });
          if (shown >= words.length) {
            if (timerRef.current) clearInterval(timerRef.current);
            timerRef.current = null;
            patch(id, { links });
            resolve();
          }
        }, 22);
      }),
    [patch, reduceMotion],
  );

  const send = useCallback(
    async (rawQuestion: string) => {
      const question = rawQuestion.trim().slice(0, 500);
      if (!question || busy) return;

      const userMessage: ChatMessage = { id: nextId(), role: "user", content: question };
      const replyId = nextId();
      const history: ChatTurn[] = [...messages, userMessage]
        .filter((message) => message.content)
        .slice(-MAX_HISTORY)
        .map(({ role, content }) => ({ role, content }));

      setMessages((current) => [
        ...current,
        userMessage,
        { id: replyId, role: "assistant", content: "", pending: true },
      ]);
      setBusy(true);

      const local = answerLocally(question);

      try {
        if (isRemoteEnabled && local.matched && local.context) {
          const controller = new AbortController();
          abortRef.current = controller;
          let streamed = "";
          await streamRemoteAnswer({
            messages: history,
            context: local.context,
            signal: controller.signal,
            onToken: (token) => {
              streamed += token;
              patch(replyId, { content: streamed, pending: true });
            },
          });
          patch(replyId, { content: streamed, links: local.links, pending: false });
        } else {
          await typeOut(replyId, local.text, local.links);
        }
      } catch (error) {
        if ((error as Error).name === "AbortError") return;
        // The proxy is optional: fall back to the built-in assistant on any failure.
        await typeOut(replyId, local.text, local.links);
      } finally {
        abortRef.current = null;
        setBusy(false);
      }
    },
    [busy, messages, patch, typeOut],
  );

  const reset = useCallback(() => {
    stop();
    setMessages([]);
  }, [stop]);

  return {
    messages,
    busy,
    send,
    stop,
    reset,
    mode: isRemoteEnabled ? "ai" : "local",
  } as const;
}
