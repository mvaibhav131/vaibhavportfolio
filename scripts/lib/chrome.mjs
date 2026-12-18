/**
 * Runs a headless Chrome or Edge and hands the caller a small DevTools-protocol client, so the build scripts
 * (link-preview image, resume PDF) can drive a page without a Playwright/Puppeteer dependency.
 * Set CHROME_PATH to use a browser that is not in the usual places.
 */
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const PORT = 9333;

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

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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

/**
 * @param {(cdp: {
 *   send: (method: string, params?: object) => Promise<any>,
 *   open: (url: string) => Promise<void>,
 *   evaluate: (expression: string) => Promise<any>,
 * }) => Promise<void>} run
 */
export async function withChrome(run) {
  const chrome = candidates.find((path) => existsSync(path));
  if (!chrome) throw new Error("Chrome or Edge not found. Set CHROME_PATH.");

  const profile = mkdtempSync(join(tmpdir(), "chrome-"));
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
    const open = async (url) => {
      const loaded = once("Page.loadEventFired");
      await send("Page.navigate", { url });
      await loaded;
    };
    const evaluate = async (expression) => {
      const { result, exceptionDetails } = await send("Runtime.evaluate", {
        expression,
        awaitPromise: true,
        returnByValue: true,
      });
      if (exceptionDetails)
        throw new Error(exceptionDetails.exception?.description ?? "Script error");
      return result.value;
    };

    await send("Page.enable");
    await send("Network.enable");
    // Keep these runs out of the analytics numbers.
    await send("Network.setBlockedURLs", {
      urls: ["*google-analytics.com*", "*googletagmanager.com*"],
    });

    await run({ send, open, evaluate });
    socket.close();
  } finally {
    browser.kill();
    await sleep(500);
    rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
  }
}
