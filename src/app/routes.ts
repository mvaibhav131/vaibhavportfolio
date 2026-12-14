import { createElement, type ComponentType } from "react";
import { isLowData } from "@/lib/network";

type PageModule = { default: ComponentType };

/** One loader per page, so each page ships as its own chunk. */
const routeLoaders = {
  home: () => import("@/features/home/HomePage"),
  experience: () => import("@/features/experience/ExperiencePage"),
  education: () => import("@/features/education/EducationPage"),
  projects: () => import("@/features/projects/ProjectsPage"),
  opensource: () => import("@/features/opensource/OpenSourcePage"),
  contact: () => import("@/features/contact/ContactPage"),
  notFound: () => import("@/features/not-found/NotFoundPage"),
} satisfies Record<string, () => Promise<PageModule>>;

export type RouteKey = keyof typeof routeLoaders;

interface RouteEntry {
  promise: Promise<void>;
  component?: ComponentType;
  error?: unknown;
}

const entries = new Map<RouteKey, RouteEntry>();

function load(key: RouteKey): RouteEntry {
  const existing = entries.get(key);
  if (existing && !existing.error) return existing;

  const entry: RouteEntry = { promise: Promise.resolve() };
  // The promise never rejects: a failure is stored and rethrown while rendering, for the error boundary.
  entry.promise = routeLoaders[key]().then(
    (module) => {
      entry.component = module.default;
    },
    (error: unknown) => {
      entry.error = error ?? new Error(`Failed to load ${key}`);
    },
  );
  entries.set(key, entry);
  return entry;
}

/**
 * Like React.lazy, but a page whose chunk was already requested (before first paint, on link hover or
 * while idle) renders synchronously, so navigating never flashes a loading skeleton.
 */
export function lazyRoute(key: RouteKey): ComponentType {
  return function LazyRoute() {
    const entry = load(key);
    if (entry.component) return createElement(entry.component);
    if (entry.error) throw entry.error;
    throw entry.promise;
  };
}

/** Forgets failed chunk loads so the next render tries the network again. */
export function retryFailedRoutes(): void {
  for (const [key, entry] of entries) if (entry.error) entries.delete(key);
}

const pathToRoute = new Map<string, RouteKey>([
  ["", "home"],
  ["experience", "experience"],
  ["education", "education"],
  ["projects", "projects"],
  ["opensource", "opensource"],
  ["contact", "contact"],
]);

function routeKey(pathname: string): RouteKey {
  return pathToRoute.get(pathname.replace(/^\/+|\/+$/g, "")) ?? "notFound";
}

/** Starts loading the code for a path (a no-op once loaded). Never rejects. */
export function preloadRoute(pathname: string): Promise<void> {
  return load(routeKey(pathname)).promise;
}

/** Warms every other page in the background once the browser is idle, unless data is scarce. Returns a canceller. */
export function prefetchAllRoutes(): () => void {
  if (isLowData()) return () => undefined;
  const run = () => {
    for (const key of pathToRoute.values()) void load(key).promise;
  };
  if ("requestIdleCallback" in window) {
    const id = window.requestIdleCallback(run, { timeout: 4000 });
    return () => window.cancelIdleCallback(id);
  }
  const id = setTimeout(run, 2000);
  return () => clearTimeout(id);
}
