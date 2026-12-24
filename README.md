# Vaibhav More — Portfolio

Modern, mobile-first developer portfolio with a Light/Dark/System theme, six accent colours, a command palette (<kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd>) and an AI assistant grounded in the portfolio's own data.

Live: [vaibhavmore.in](https://vaibhavmore.in)

## Stack

| Concern  | Choice                                                        |
| -------- | ------------------------------------------------------------- |
| Build    | Vite 8, TypeScript 6 (strict), pnpm                           |
| UI       | React 19, Tailwind CSS v4 (CSS-first design tokens), Lucide   |
| Routing  | React Router (BrowserRouter, route-level code splitting)      |
| State    | Zustand 5 (theme + UI overlays)                               |
| Icons    | Iconify, bundled at build time (no runtime API calls)         |
| Contact  | EmailJS (browser-safe public keys)                            |
| AI       | Local BM25 retrieval + optional streaming LLM proxy (Workers) |
| Quality  | ESLint 10 (flat), Prettier, Vitest + Testing Library          |
| Delivery | Netlify (netlify.toml), GitHub Actions CI, or Docker + nginx  |

## Getting started

Requires Node 22+ and [pnpm](https://pnpm.io) (`corepack enable` is enough).

```bash
pnpm install
pnpm dev          # http://localhost:5173
```

| Script                             | What it does                                                                                                       |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `pnpm build`                       | Typecheck + production build into `dist/`                                                                          |
| `pnpm preview`                     | Serve the production build locally                                                                                 |
| `pnpm lint` / `typecheck` / `test` | Quality gates (also run in CI)                                                                                     |
| `pnpm icons:build`                 | Re-bundle Iconify icons after adding a new icon id                                                                 |
| `pnpm icons:pwa`                   | Regenerate the install icons (VM badge) and the ms-icon tiles (profile photo)                                      |
| `pnpm og:image`                    | Re-capture the link-preview image `desc.png` from the running site (`pnpm dev` first)                              |
| `pnpm resume:pdf`                  | Regenerate the resume (`scripts/build-resume-html.mjs`) and print the one-page PDF to `resume/` (`pnpm dev` first) |
| `pnpm data:github`                 | Refresh open-source PR/issue data (needs `GITHUB_TOKEN`)                                                           |
| `pnpm assets:optimize`             | Generate WebP posters/logos (CI runs it before every build)                                                        |

## Project structure

```
src/
├── app/            App shell: router, layout, navigation
├── components/
│   ├── layout/     Navbar, mobile tab bar + sheet, footer, theme controls
│   └── ui/         Design-system primitives (Button, Card, Section, Dialog, …)
├── features/       One folder per page/feature
│   ├── home/  experience/  education/  projects/  opensource/  contact/
│   └── assistant/  Knowledge base, BM25 search, streaming client, chat UI, command palette
├── data/           Typed content — edit these files to update the site
│   └── generated/  Machine-generated (GitHub activity, bundled icons)
├── hooks/  lib/  store/  styles/  test/
workers/ai-chat/    Optional Cloudflare Worker for the live-AI assistant
scripts/            Icon bundling, GitHub data fetch, image optimisation
```

### Updating content

Everything shown on the site lives in `src/data/` as typed modules — no component edits needed:

- `profile.ts` — name, bio, socials, resume link
- `experience.ts`, `education.ts`, `projects.ts`, `skills.ts`
- In `projects.ts`, projects are listed in display order — put the best first (the mobile view shows the first four as cards). `featured: true` shows a project on the home page; `role` and `highlights` add a short case study.
- `tech.ts` — one registry of technologies (label + icon) reused everywhere

The AI assistant builds its knowledge base from the same files, so answers stay in sync automatically. After adding a new icon id run `pnpm icons:build`.

## Theming

Design tokens are CSS variables in `src/styles/index.css`. Mode (`light`/`dark`/`system`, default `system`) toggles the `dark` class on `<html>`; the accent is a hue pair set through `data-accent`. A tiny inline script in `index.html` applies the saved theme before first paint to avoid a flash.

## Configuration

Create a `.env` file (never commit it). All variables are public, build-time values:

| Variable                                                   | Purpose                                                      |
| ---------------------------------------------------------- | ------------------------------------------------------------ |
| `VITE_EMAILJS_SERVICE_ID` / `_TEMPLATE_ID` / `_PUBLIC_KEY` | Contact form. Without them the form opens `mailto:` instead. |
| `VITE_AI_ENDPOINT`                                         | URL of the optional AI proxy (below)                         |
| `GITHUB_TOKEN`, `GITHUB_USERNAME`                          | Used only by `pnpm data:github`; never shipped               |

The old `REACT_APP_EMAILJS_*` names are still read as a fallback.

> **Secrets stay out of the bundle.** Anything prefixed `VITE_` is visible to every visitor. Do not put private API keys (WhatsApp/CallMeBot, GitHub tokens, LLM keys) in the client — route them through a server or Worker.

## AI assistant

Works out of the box with **no backend**: questions are matched against the portfolio's knowledge base with BM25 + synonym expansion and answered from the best chunks.

For free-form, streaming answers deploy the included Worker (Cloudflare Workers AI — no API key):

```bash
cd workers/ai-chat
pnpm dlx wrangler deploy
```

Then set `VITE_AI_ENDPOINT` to the Worker URL and rebuild. The client sends only the question plus retrieved context; the Worker enforces the system prompt, input limits and an origin allow-list (`ALLOWED_ORIGINS` in `wrangler.jsonc`). If the Worker is unreachable the assistant silently falls back to local answers.

## Performance & offline

Built to load fast on weak connections:

- **Instant pages.** Each page is its own chunk, loaded before first paint, on link hover/touch and while idle (`src/app/routes.ts`), so navigating never shows a loading skeleton. A failed chunk shows a "Try again" screen instead of a blank page.
- **Works offline.** A Workbox service worker (`vite-plugin-pwa`) precaches the app shell, every page chunk, the Latin fonts and the portrait on the first visit, caches images as they are viewed, and serves deep links offline. Updates wait for the visitor ("A new version is ready · Reload"), so an open tab never loses its code. Skipped on data-saver connections.
- **Data-saver aware.** On `Save-Data` or 2G connections (`src/lib/network.ts`) the site skips background prefetching, the service worker and analytics, drops the splash delay and shows project previews behind a "Load preview" tap.
- **Lean images.** `pnpm assets:optimize` writes `.webp` siblings (posters at 1200 px and a 640 px phone size, large logos at 640 px). The app uses them automatically when they exist and falls back to the original PNG/JPG, so commit the generated files or let CI create them.
- **Small first load.** Fonts are self-hosted and the Latin files are preloaded, icons are bundled at build time, analytics loads after the page is interactive, and the launch splash shows your photo so mobile never opens on a blank screen.

## Deployment

**Netlify (production):** the site is built and deployed by Netlify from `master`, configured by `netlify.toml` (`pnpm build`, publish `dist`, SPA redirect, long-lived caching for hashed assets). Set the build variables in _Site configuration → Environment variables_: `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` (the legacy `REACT_APP_EMAILJS_*` names still work) and optionally `VITE_AI_ENDPOINT`. Netlify's own build settings are overridden by `netlify.toml`.

**CI:** `.github/workflows/ci.yml` lints, typechecks, tests and builds every push and pull request. It does not deploy.

**Docker:**

```bash
docker compose up --build   # http://localhost:3001
```

Deep links (`/projects`) work on Netlify through the redirect in `netlify.toml` (and on static hosts that serve `404.html` through a generated copy of `index.html`). Old `/#/projects` URLs are redirected automatically.

`.github/workflows/refresh-data.yml` opens a weekly PR with fresh open-source activity (requires a `GH_DATA_TOKEN` secret).

## License

[MIT](LICENSE)
