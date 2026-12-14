import { useEffect } from "react";
import { CloudOff, RefreshCw, X } from "lucide-react";
import { usePwaStore } from "@/store/pwa";

/** Small status toast: "ready offline" fades on its own, "update available" waits for a click. */
export function PwaToast() {
  const status = usePwaStore((state) => state.status);
  const applyUpdate = usePwaStore((state) => state.applyUpdate);
  const dismiss = usePwaStore((state) => state.dismiss);

  useEffect(() => {
    if (status !== "offline-ready") return;
    const timer = setTimeout(dismiss, 4500);
    return () => clearTimeout(timer);
  }, [status, dismiss]);

  if (status === "idle") return null;

  return (
    <div
      role="status"
      className="fixed inset-x-4 bottom-[calc(6rem+env(safe-area-inset-bottom))] z-40 mx-auto flex max-w-sm animate-fade-up items-center gap-3 rounded-2xl border border-border bg-surface p-3 pl-4 text-sm shadow-card lg:right-6 lg:bottom-24 lg:left-auto lg:mx-0"
    >
      {status === "update-ready" ? (
        <>
          <RefreshCw className="size-4 shrink-0 text-accent" aria-hidden />
          <span className="flex-1">A new version is ready.</span>
          <button
            type="button"
            onClick={applyUpdate}
            className="h-9 rounded-full bg-gradient-accent px-4 font-medium text-accent-fg"
          >
            Reload
          </button>
        </>
      ) : (
        <>
          <CloudOff className="size-4 shrink-0 text-accent" aria-hidden />
          <span className="flex-1">
            Saved for offline — this site now works without a connection.
          </span>
        </>
      )}
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss"
        className="grid size-9 shrink-0 place-items-center rounded-full text-muted hover:text-fg"
      >
        <X className="size-4" aria-hidden />
      </button>
    </div>
  );
}
