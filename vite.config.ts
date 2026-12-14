import { copyFileSync, existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import { defineConfig, type Plugin } from "vitest/config";

// GitHub Pages serves 404.html for unknown paths; reusing index.html lets the SPA router handle deep links.
function spaFallback(): Plugin {
  let outDir = "dist";
  return {
    name: "spa-404-fallback",
    apply: "build",
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      copyFileSync(`${outDir}/index.html`, `${outDir}/404.html`);
    },
  };
}

// Lists the WebP posters that `pnpm assets:optimize` generated, so the app can prefer them and fall back
// to the original PNG/JPG when they have not been generated.
function posterFormats(): Plugin {
  const id = "virtual:poster-webp";
  const resolvedId = `\0${id}`;
  return {
    name: "poster-formats",
    resolveId: (source) => (source === id ? resolvedId : undefined),
    load(source) {
      if (source !== resolvedId) return;
      const directory = "public/project-posters";
      const files = existsSync(directory)
        ? readdirSync(directory).filter((file) => file.endsWith(".webp"))
        : [];
      return `export default ${JSON.stringify(files)};`;
    },
  };
}

// Starts downloading the Latin font files with the HTML instead of after the CSS has been parsed.
function preloadFonts(): Plugin {
  return {
    name: "preload-latin-fonts",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(_html, context) {
        const files = Object.keys(context.bundle ?? {}).filter((file) =>
          /(inter|space-grotesk)-latin-wght-normal-.+\.woff2$/.test(file),
        );
        return files.map((file) => ({
          tag: "link",
          attrs: {
            rel: "preload",
            as: "font",
            type: "font/woff2",
            href: `/${file}`,
            crossorigin: "",
          },
          injectTo: "head" as const,
        }));
      },
    },
  };
}

const DAY = 60 * 60 * 24;

// Offline support: the app shell and every page chunk are precached on first visit, images are cached
// as they are viewed. Updates wait for the visitor (see PwaToast) so an open tab never loses its chunks.
const pwa = VitePWA({
  registerType: "prompt",
  injectRegister: false,
  manifest: false,
  workbox: {
    globPatterns: [
      "**/*.{js,css,html,svg,webmanifest,woff2}",
      "assets/vaibhavmore_hd-*.png",
    ],
    // Only the Latin font subsets are precached; other scripts load on demand.
    globIgnores: [
      "**/*-{latin-ext,cyrillic,cyrillic-ext,greek,greek-ext,vietnamese}-*.woff2",
      "404.html",
    ],
    navigateFallback: "/index.html",
    navigateFallbackDenylist: [/\.[a-z0-9]+$/i],
    cleanupOutdatedCaches: true,
    clientsClaim: true,
    runtimeCaching: [
      {
        urlPattern: ({ request, sameOrigin }) =>
          sameOrigin && request.destination === "image",
        handler: "CacheFirst",
        options: {
          cacheName: "images",
          expiration: { maxEntries: 60, maxAgeSeconds: 30 * DAY },
          cacheableResponse: { statuses: [200] },
        },
      },
      {
        urlPattern: ({ request, sameOrigin }) =>
          !sameOrigin && request.destination === "image",
        handler: "StaleWhileRevalidate",
        options: {
          cacheName: "remote-images",
          expiration: { maxEntries: 60, maxAgeSeconds: 7 * DAY },
          cacheableResponse: { statuses: [0, 200] },
        },
      },
    ],
  },
});

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    spaFallback(),
    posterFormats(),
    preloadFonts(),
    ...(process.env.VITEST ? [] : [pwa]),
  ],
  // Legacy REACT_APP_EMAILJS_* names keep working; other REACT_APP_* secrets are intentionally not exposed.
  envPrefix: ["VITE_", "REACT_APP_EMAILJS_"],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  build: {
    target: "es2023",
    sourcemap: false,
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    css: false,
    include: ["src/**/*.test.{ts,tsx}"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/main.tsx", "src/test/**", "src/data/generated/**"],
    },
  },
});
