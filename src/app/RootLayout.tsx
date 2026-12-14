import { lazy, Suspense, useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router";
import { AssistantLauncher } from "@/features/assistant/AssistantLauncher";
import { Footer } from "@/components/layout/Footer";
import { MobileNav } from "@/components/layout/MobileNav";
import { Navbar } from "@/components/layout/Navbar";
import { PwaToast } from "@/components/layout/PwaToast";
import { RouteErrorBoundary } from "@/components/layout/RouteErrorBoundary";
import { useSpotlight } from "@/hooks/useSpotlight";
import { useUiStore } from "@/store/ui";
import { prefetchAllRoutes, preloadRoute } from "./routes";

const CommandPalette = lazy(() => import("@/features/assistant/CommandPalette"));

/** Loads a page's code as soon as a link to it is hovered, focused or touched, and warms the rest when idle. */
function useRoutePrefetch() {
  useEffect(() => {
    const onIntent = (event: Event) => {
      const anchor = (event.target as Element | null)?.closest?.("a[href^='/']");
      if (anchor)
        void preloadRoute(
          new URL(anchor.getAttribute("href")!, location.origin).pathname,
        );
    };
    const events = ["pointerover", "touchstart", "focusin"] as const;
    for (const name of events)
      document.addEventListener(name, onIntent, { passive: true });
    const cancelPrefetch = prefetchAllRoutes();
    return () => {
      for (const name of events) document.removeEventListener(name, onIntent);
      cancelPrefetch();
    };
  }, []);
}

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // Wait a frame so lazily rendered sections exist before scrolling to them.
      const frame = requestAnimationFrame(() =>
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }),
      );
      return () => cancelAnimationFrame(frame);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

function useGlobalShortcuts() {
  const setPaletteOpen = useUiStore((state) => state.setPaletteOpen);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen(!useUiStore.getState().paletteOpen);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setPaletteOpen]);
}

/** Route-loading placeholder that mirrors the real page layout, so nothing jumps when it arrives. */
function PageFallback() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="mx-auto min-h-[70dvh] w-full max-w-6xl px-4 pt-28 sm:px-6 lg:px-8"
    >
      <div className="h-4 w-28 skeleton rounded-full" />
      <div className="mt-5 h-12 w-3/4 max-w-xl skeleton rounded-2xl" />
      <div className="mt-4 h-5 w-2/3 max-w-lg skeleton rounded-full" />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="h-56 skeleton rounded-[1.75rem]" />
        ))}
      </div>
    </div>
  );
}

export function RootLayout() {
  const { pathname } = useLocation();
  const paletteOpen = useUiStore((state) => state.paletteOpen);
  const [paletteMounted, setPaletteMounted] = useState(paletteOpen);
  if (paletteOpen && !paletteMounted) setPaletteMounted(true);
  useGlobalShortcuts();
  useRoutePrefetch();
  useSpotlight();

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-accent px-4 py-2 font-medium text-accent-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <ScrollManager />
      <Navbar />
      <main id="main" className="flex-1">
        <RouteErrorBoundary resetKey={pathname}>
          <Suspense fallback={<PageFallback />}>
            <div key={pathname} className="animate-fade-in">
              <Outlet />
            </div>
          </Suspense>
        </RouteErrorBoundary>
      </main>
      <Footer />
      <MobileNav />
      <AssistantLauncher />
      <PwaToast />
      {paletteMounted && (
        <Suspense fallback={null}>
          <CommandPalette />
        </Suspense>
      )}
    </div>
  );
}
