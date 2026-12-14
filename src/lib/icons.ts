import type { IconifyIcon, IconifyJSON } from "@iconify/react/offline";

/**
 * Icons are served from a bundled, lazily loaded collection (see scripts/build-icons.mjs),
 * so no icon ever triggers a request to the Iconify API.
 */
const registry = new Map<string, IconifyIcon>();
const listeners = new Set<() => void>();
let version = 0;
let started = false;

function register(collection: IconifyJSON) {
  const { prefix, icons, aliases = {}, width, height } = collection;
  if (!prefix || !icons) return;
  for (const name of [...Object.keys(icons), ...Object.keys(aliases)]) {
    const alias = aliases[name];
    const base = icons[alias?.parent ?? name];
    if (!base) continue;
    registry.set(`${prefix}:${name}`, {
      ...base,
      ...alias,
      width: base.width ?? width ?? 16,
      height: base.height ?? height ?? 16,
    } as IconifyIcon);
  }
}

/** Loads the icon bundle in its own chunk; safe to call more than once. */
export function loadIcons(): Promise<void> {
  if (started) return Promise.resolve();
  started = true;
  return import("@/data/generated/icons.json")
    .then((module) => {
      // One malformed collection must never take every other icon down with it.
      for (const collection of module.default as unknown as IconifyJSON[]) {
        try {
          register(collection);
        } catch (error) {
          console.error("Skipping invalid icon collection", error);
        }
      }
    })
    .catch((error) => console.error("Failed to load icons", error))
    .finally(() => {
      version += 1;
      listeners.forEach((listener) => listener());
    });
}

export const subscribeToIcons = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const getIconsVersion = () => version;

export const getIcon = (id: string): IconifyIcon | undefined => registry.get(id);
