import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

interface Options {
  typeMs?: number;
  deleteMs?: number;
  pauseMs?: number;
}

/** Cycles through words with a typing effect; shows the first word statically for reduced-motion users. */
export function useTypewriter(
  words: readonly string[],
  { typeMs = 65, deleteMs = 30, pauseMs = 1700 }: Options = {},
): string {
  const reduceMotion = usePrefersReducedMotion();
  const [state, setState] = useState({ index: 0, length: 0, deleting: false });

  useEffect(() => {
    if (reduceMotion || words.length === 0) return;
    const word = words[state.index] ?? "";
    let delay = state.deleting ? deleteMs : typeMs;
    if (!state.deleting && state.length === word.length) delay = pauseMs;

    const timer = setTimeout(() => {
      setState((prev) => {
        const current = words[prev.index] ?? "";
        if (!prev.deleting && prev.length === current.length)
          return { ...prev, deleting: true };
        if (prev.deleting && prev.length === 0) {
          return { index: (prev.index + 1) % words.length, length: 0, deleting: false };
        }
        return { ...prev, length: prev.length + (prev.deleting ? -1 : 1) };
      });
    }, delay);
    return () => clearTimeout(timer);
  }, [state, reduceMotion, words, typeMs, deleteMs, pauseMs]);

  if (reduceMotion) return words[0] ?? "";
  return (words[state.index] ?? "").slice(0, state.length);
}
