import { lazy, Suspense, useState } from "react";
import { Sparkles } from "lucide-react";
import { useUiStore } from "@/store/ui";

const AssistantPanel = lazy(() => import("./AssistantPanel"));

/** Floating button (always loaded). The chat panel is code-split and mounts on first open. */
export function AssistantLauncher() {
  const open = useUiStore((state) => state.assistantOpen);
  const setOpen = useUiStore((state) => state.setAssistantOpen);
  const [everOpened, setEverOpened] = useState(open);
  if (open && !everOpened) setEverOpened(true);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Ask my AI assistant"
        aria-haspopup="dialog"
        className="group fixed right-4 bottom-[calc(5.75rem+env(safe-area-inset-bottom))] z-30 inline-flex h-14 items-center gap-2 rounded-full bg-gradient-accent px-4 text-accent-fg shadow-xl shadow-accent/30 transition hover:scale-105 active:scale-95 lg:right-6 lg:bottom-6"
      >
        <span className="relative grid place-items-center">
          <span
            className="absolute inline-flex size-6 animate-ping-slow rounded-full bg-accent-fg/30"
            aria-hidden
          />
          <Sparkles className="relative size-6" aria-hidden />
        </span>
        <span className="hidden text-sm font-semibold md:inline">Ask AI</span>
      </button>

      {everOpened && (
        <Suspense fallback={null}>
          <AssistantPanel />
        </Suspense>
      )}
    </>
  );
}
