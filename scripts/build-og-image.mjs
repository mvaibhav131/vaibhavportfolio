/**
 * Captures the link-preview image (public/icons/desc.png, the og:image) from the running site: a 1200x630
 * desktop screenshot of the hero.
 *
 *   pnpm dev                 (or `pnpm build && pnpm preview`, then set OG_URL to the preview address)
 *   pnpm og:image
 *
 * Needs Chrome or Edge (see scripts/lib/chrome.mjs). Run it again whenever the hero changes.
 */
import sharp from "sharp";
import { withChrome } from "./lib/chrome.mjs";

const URL_TO_CAPTURE = process.env.OG_URL ?? "http://localhost:5173/";
const OUT = "public/icons/desc.png";
// 1440x756 has the same ratio as the 1200x630 Open Graph size, so the resize below does not crop anything.
const VIEWPORT = { width: 1440, height: 756 };
// The hero types its role line out; wait until the AI-forward one is complete so the image never shows a half word.
const ROLE = "Agentic AI & LLM Engineer";

await withChrome(async ({ send, open, evaluate }) => {
  await send("Emulation.setDeviceMetricsOverride", {
    ...VIEWPORT,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await open(URL_TO_CAPTURE);

  const ready = await evaluate(`(async () => {
    const role = ${JSON.stringify(ROLE)};
    const shown = () => [...document.querySelectorAll("main p")].some((p) => p.textContent === role);
    const deadline = Date.now() + 25000;
    while (Date.now() < deadline && !shown()) await new Promise((resolve) => setTimeout(resolve, 50));
    // The floating "Ask AI" button would sit on top of the hero in the preview.
    for (const el of document.querySelectorAll("button, a, div")) {
      if (getComputedStyle(el).position === "fixed" && /Ask AI/.test(el.textContent ?? "")) el.style.display = "none";
    }
    scrollTo(0, 0);
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    return shown();
  })()`);
  if (!ready)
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
});
