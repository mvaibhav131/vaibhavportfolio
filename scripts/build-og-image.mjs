/**
 * Captures the link-preview image (public/icons/desc.png, the og:image) from the running site: a 1200x630
 * desktop screenshot of the hero.
 *
 *   pnpm dev                 (or `pnpm build && pnpm preview`, then set OG_URL to the preview address)
 *   pnpm og:image
 *
 * Needs Chrome or Edge (set CHROME_PATH to use another browser). It drives the browser over the DevTools
 * protocol, so there is no extra dependency. Run it again whenever the hero changes.
 */
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";

const URL_TO_CAPTURE = process.env.OG_URL ?? "http://localhost:5173/";
const OUT = "public/icons/desc.png";
const PORT = 9333;
// 1440x756 has the same ratio as the 1200x630 Open Graph size, so the resize below does not crop anything.
const VIEWPORT = { width: 1440, height: 756 };
// The hero types its role line out; wait until the AI-forward one is complete so the image never shows a half word.
const ROLE = "Agentic AI & LLM Engineer";

const candidates = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean);
const chrome = candidates.find((path) => existsSync(path));
if (!chrome) throw new Error("Chrome or Edge not found. Set CHROME_PATH.");

const profile = mkdtempSync(join(tmpdir(), "og-"));
const browser = spawn(
  chrome,
  [
    "--headless=new",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profile}`,
    "--hide-scrollbars",
    "--no-first-run",
    "--force-device-scale-factor=1",
    "about:blank",
  ],
  { stdio: "ignore" },
);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function debuggerUrl() {
  for (let i = 0; i < 50; i++) {
    try {
      const targets = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const page = targets.find((target) => target.type === "page");
      if (page) return page.webSocketDebuggerUrl;
    } catch {
      // The browser is still starting.
    }
    await sleep(200);
  }
  throw new Error("The browser did not start in time.");
}

try {
  const socket = new WebSocket(await debuggerUrl());
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });

  let id = 0;
  const pending = new Map();
  const waiting = new Map();
  socket.addEventListener("message", ({ data }) => {
    const message = JSON.parse(data);
    if (message.id) {
      const done = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) done.reject(new Error(message.error.message));
      else done.resolve(message.result);
    } else waiting.get(message.method)?.();
  });
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      pending.set(++id, { resolve, reject });
      socket.send(JSON.stringify({ id, method, params }));
    });
  const once = (method) =>
    new Promise((resolve) => {
      waiting.set(method, () => {
        waiting.delete(method);
        resolve();
      });
    });

  await send("Page.enable");
  await send("Network.enable");
  // Keep the preview run out of the analytics numbers.
  await send("Network.setBlockedURLs", {
    urls: ["*google-analytics.com*", "*googletagmanager.com*"],
  });
  await send("Emulation.setDeviceMetricsOverride", {
    ...VIEWPORT,
    deviceScaleFactor: 1,
    mobile: false,
  });

  const loaded = once("Page.loadEventFired");
  await send("Page.navigate", { url: URL_TO_CAPTURE });
  await loaded;

  const ready = await send("Runtime.evaluate", {
    awaitPromise: true,
    returnByValue: true,
    expression: `(async () => {
      const role = ${JSON.stringify(ROLE)};
      const deadline = Date.now() + 25000;
      while (Date.now() < deadline) {
        if ([...document.querySelectorAll("main p")].some((p) => p.textContent === role)) break;
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
      // The floating "Ask AI" button would sit on top of the hero in the preview.
      for (const el of document.querySelectorAll("button, a, div")) {
        if (getComputedStyle(el).position === "fixed" && /Ask AI/.test(el.textContent ?? "")) el.style.display = "none";
      }
      scrollTo(0, 0);
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      return [...document.querySelectorAll("main p")].some((p) => p.textContent === role);
    })()`,
  });
  if (!ready.result.value)
    throw new Error(
      `The hero never showed "${ROLE}"; is the site running at ${URL_TO_CAPTURE}?`,
    );

  const { data } = await send("Page.captureScreenshot", { format: "png" });
  const info = await sharp(Buffer.from(data, "base64"))
    .resize(1200, 630)
    .png({ palette: true, quality: 92, effort: 10, compressionLevel: 9 })
    .toFile(OUT);
  console.log(
    `${OUT} (${info.width}x${info.height}, ${(info.size / 1024).toFixed(1)} KB)`,
  );
  socket.close();
} finally {
  browser.kill();
  await sleep(500);
  rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
}
