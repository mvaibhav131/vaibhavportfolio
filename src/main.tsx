import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import App from "./app/App";
import { preloadRoute } from "./app/routes";
import { loadIcons } from "./lib/icons";
import { isLowData } from "./lib/network";
import { initServiceWorker } from "./lib/pwa";
import "./styles/index.css";

// Icons and the current page's code load in parallel with the first render.
const iconsReady = loadIcons();
const routeReady = preloadRoute(location.pathname);

/** The launch splash covers the page until it renders, so waiting for the route chunk never shows a blank screen. */
async function start() {
  await Promise.race([routeReady, new Promise((resolve) => setTimeout(resolve, 2500))]);
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
void start();

/** Fades out the launch splash (see index.html) once fonts and icons are ready. */
function dismissSplash() {
  const boot = document.getElementById("boot");
  if (!boot) return;

  let firstVisit = true;
  try {
    firstVisit = !sessionStorage.getItem("booted");
    sessionStorage.setItem("booted", "1");
  } catch {
    /* storage blocked: treat every load as a first visit */
  }

  // performance.now() counts from navigation start, so the splash is never shown for less than this.
  // On slow or data-saving connections nothing is held back for the animation.
  const minimumMs = isLowData() ? 0 : firstVisit ? 900 : 250;
  const timeout = new Promise((resolve) => setTimeout(resolve, 2500));
  const assets = Promise.all([
    document.fonts?.ready,
    iconsReady.catch(() => undefined),
    routeReady,
  ]);

  void Promise.race([assets, timeout])
    .then(
      () =>
        new Promise((resolve) =>
          setTimeout(resolve, Math.max(0, minimumMs - performance.now())),
        ),
    )
    .then(() => {
      boot.classList.add("boot-hide");
      setTimeout(() => boot.remove(), 600);
    });
}

dismissSplash();
initServiceWorker();
