/**
 * Generates design/linkedin-banner.html — the 1584x396 LinkedIn cover.
 *
 *   node design/build-linkedin-banner.mjs
 *   pnpm dev   ->   http://localhost:5173/design/linkedin-banner.html
 *   DevTools -> right-click <div class="banner"> -> "Capture node screenshot"  (exports the PNG)
 *
 * Concept: the profile photo is the hub of the network. The stack orbits it (React, TypeScript, Next.js,
 * Node.js), a trace runs through the website and the clouds (Azure, AWS, GCP) into the AI agent cluster
 * (Claude at the centre; OpenAI, Gemini, OpenRouter, DeepSeek, Copilot and Cursor around it). Concepts (Agentic
 * AI, RAG, MCP, Multi-cloud) live in the sub line only, so no tile repeats a word that is already written.
 *
 * Built for phones first: LinkedIn shows the cover at ~0.25x on mobile, so the headline, the website pill and
 * the logo discs are big and there is nothing small to read. LinkedIn covers the bottom-left with the photo:
 * on desktop ~x 50-370 from y 200, on phones a larger circle (~x 70-455 from y 210), so the text starts at
 * x 484. The owner-only edit pencil sits top-right (desktop) / over the right cluster (phone); visitors don't see it.
 */
import { readFileSync, writeFileSync } from "node:fs";

const sets = JSON.parse(readFileSync("src/data/generated/icons.json", "utf8"));

/** Gemini is only in the icon set as a wordmark, which is unreadable in a small disc, so draw its sparkle. */
const GEMINI = (size) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="gemini" gradientUnits="userSpaceOnUse" x1="3" y1="21" x2="21" y2="3"><stop stop-color="#4285f4"/><stop offset="0.55" stop-color="#9b72cb"/><stop offset="1" stop-color="#d96570"/></linearGradient></defs><path fill="url(#gemini)" d="M12 0C12.6 6.5 17.5 11.4 24 12 17.5 12.6 12.6 17.5 12 24 11.4 17.5 6.5 12.6 0 12 6.5 11.4 11.4 6.5 12 0Z"/></svg>`;

/** Inline SVG for an Iconify icon from the site's offline bundle (run `pnpm icons:build` after adding one to src/). */
function icon(id, size) {
  if (id === "custom:gemini") return GEMINI(size);
  const [prefix, name] = id.split(":");
  const set = sets.find((s) => s.prefix === prefix);
  const data = set?.icons[name];
  if (!data) throw new Error(`Icon not found in the offline set: ${id}`);
  const w = data.width ?? set.width ?? 24;
  const h = data.height ?? set.height ?? 24;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${data.body}</svg>`;
}

const GLOBE =
  '<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.7 3.9 5.9 3.9 9.5s-1.3 6.8-3.9 9.5c-2.6-2.7-3.9-5.9-3.9-9.5S9.4 5.2 12 2.5Z"/></svg>';

// The photo sits on top of the hub, so the edges appear to leave the photo.
const hub = { x: 210, y: 330 };
const orbit = [
  ["logos:react", 67, 119],
  ["logos:typescript-icon", 166, 79],
  ["logos:nextjs-icon", 272, 79],
  ["logos:nodejs-icon", 367, 129],
];
const clouds = ["logos:microsoft-azure", "logos:aws", "logos:google-cloud"];
const agent = { x: 1350, y: 198, icon: "devicon:claude" };
// Six tools on an ellipse around the agent hub (clockwise from the top).
const aiTools = [
  "logos:openai-icon",
  "custom:gemini",
  "simple-icons:openrouter",
  "logos:deepseek-icon",
  "logos:github-copilot",
  "logos:cursor-icon",
];
const AI_RX = 108;
const AI_RY = 136;
const satellites = aiTools.map((id, i) => {
  const angle = ((-90 + i * 60) * Math.PI) / 180;
  return [
    id,
    Math.round(agent.x + AI_RX * Math.cos(angle)),
    Math.round(agent.y + AI_RY * Math.sin(angle)),
  ];
});

const disc = (content, cx, cy, size, cls = "") =>
  `<div class="disc ${cls}" style="left:${cx - size / 2}px;top:${cy - size / 2}px;width:${size}px;height:${size}px">${content}</div>`;

// Single-colour marks (currentColor) that look better in their brand colour than in the default dark ink.
const TINT = { "simple-icons:openrouter": "#6467f2" };
const tinted = (id, size) =>
  TINT[id]
    ? `<span style="display:grid;color:${TINT[id]}">${icon(id, size)}</span>`
    : icon(id, size);

const lerp = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
const line = (a, b) => `<path d="M${a.x} ${a.y}L${b.x} ${b.y}" />`;

// Orbit/agent edges, plus one trace along the website row that bends up into the agent hub.
const edges = [
  ...orbit.map(([, x, y]) => line(hub, { x, y })),
  ...satellites.map(([, x, y]) => line(agent, { x, y })),
  `<path d="M${hub.x} 327H1178Q1196 327 1196 309V216Q1196 198 1214 198H${agent.x}" />`,
].join("");

const dots = [
  ...orbit.map(([, x, y]) => lerp(hub, { x, y }, 0.58)),
  { x: 425, y: 327 },
  { x: 1196, y: 262 },
]
  .map(
    (p) =>
      `<circle cx="${p.x}" cy="${p.y}" r="13" fill="#f0abfc" fill-opacity="0.22"/><circle cx="${p.x}" cy="${p.y}" r="5.5" fill="#fff"/>`,
  )
  .join("");

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Vaibhav More — LinkedIn banner (1584x396)</title>
    <style>
      html,
      body {
        margin: 0;
        background: #0b0b12;
      }
      .banner {
        position: relative;
        width: 1584px;
        height: 396px;
        overflow: hidden;
        color: #fff;
        font-family: "Inter Variable", system-ui, sans-serif;
        background:
          radial-gradient(520px 420px at ${hub.x}px ${hub.y}px, rgba(167, 120, 255, 0.55), transparent 70%),
          radial-gradient(520px 440px at ${agent.x}px ${agent.y}px, rgba(217, 70, 239, 0.5), transparent 70%),
          radial-gradient(640px 360px at 55% -25%, rgba(129, 140, 248, 0.4), transparent 66%),
          linear-gradient(115deg, #1c1052 0%, #34198a 50%, #5a22b8 100%);
      }
      .grid {
        position: absolute;
        inset: 0;
        background-image:
          linear-gradient(rgba(255, 255, 255, 0.045) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.045) 1px, transparent 1px);
        background-size: 44px 44px;
      }
      .net {
        position: absolute;
        inset: 0;
      }
      .disc {
        position: absolute;
        display: grid;
        place-items: center;
        box-sizing: border-box;
        border-radius: 50%;
        background: #fff;
        color: #14102e;
        box-shadow:
          0 0 0 7px rgba(255, 255, 255, 0.14),
          0 14px 30px rgba(10, 4, 40, 0.42);
      }
      .disc.flow {
        position: static;
      }
      .disc.agent {
        box-shadow:
          0 0 0 12px rgba(255, 255, 255, 0.16),
          0 0 70px 10px rgba(240, 171, 252, 0.55);
      }
      .copy {
        position: absolute;
        left: 484px;
        top: 22px;
        width: 700px;
      }
      h1 {
        margin: 0;
        font-family: "Space Grotesk Variable", "Inter Variable", sans-serif;
        font-weight: 700;
        font-size: 86px;
        line-height: 1.02;
        letter-spacing: -0.025em;
        text-shadow: 0 4px 24px rgba(10, 4, 40, 0.45);
      }
      h1 span {
        background: linear-gradient(90deg, #c4b5fd 0%, #f0abfc 55%, #fda4af 100%);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        text-shadow: none;
      }
      .sub {
        margin: 12px 0 0;
        font-size: 40px;
        font-weight: 650;
        letter-spacing: -0.01em;
        color: rgba(255, 255, 255, 0.94);
        text-shadow: 0 2px 14px rgba(10, 4, 40, 0.5);
      }
      .sub i {
        font-style: normal;
        color: #f0abfc;
        padding: 0 6px;
      }
      .foot {
        position: absolute;
        left: 484px;
        top: 288px;
        display: flex;
        align-items: center;
        gap: 22px;
      }
      .site {
        display: flex;
        align-items: center;
        gap: 12px;
        height: 76px;
        padding: 0 30px 0 20px;
        border-radius: 999px;
        font-family: "Space Grotesk Variable", "Inter Variable", sans-serif;
        font-size: 44px;
        font-weight: 700;
        letter-spacing: -0.01em;
        background: linear-gradient(90deg, #8b5cf6, #d946ef);
        box-shadow:
          0 0 0 3px rgba(255, 255, 255, 0.22),
          0 14px 36px rgba(217, 70, 239, 0.45);
      }
      .clouds {
        display: flex;
        gap: 10px;
      }
    </style>
    <script type="module">
      import "@fontsource-variable/inter";
      import "@fontsource-variable/space-grotesk";
    </script>
  </head>
  <body>
    <div class="banner">
      <div class="grid"></div>

      <svg class="net" width="1584" height="396" viewBox="0 0 1584 396" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="edge" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1584" y2="0">
            <stop offset="0" stop-color="#c4b5fd" />
            <stop offset="0.55" stop-color="#f0abfc" />
            <stop offset="1" stop-color="#fda4af" />
          </linearGradient>
          <filter id="glow" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
          <g id="edges" stroke="url(#edge)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${edges}</g>
        </defs>
        <g stroke="#fff">
          <circle cx="${hub.x}" cy="${hub.y}" r="175" stroke-opacity="0.12" />
          <circle cx="${hub.x}" cy="${hub.y}" r="255" stroke-opacity="0.22" stroke-dasharray="3 12" stroke-width="3" stroke-linecap="round" />
          <circle cx="${hub.x}" cy="${hub.y}" r="335" stroke-opacity="0.1" />
          <ellipse cx="${agent.x}" cy="${agent.y}" rx="${AI_RX}" ry="${AI_RY}" stroke-opacity="0.24" stroke-dasharray="3 12" stroke-width="3" stroke-linecap="round" />
        </g>
        <use href="#edges" filter="url(#glow)" opacity="0.7" />
        <use href="#edges" opacity="0.9" />
        ${dots}
      </svg>

      ${orbit.map(([id, x, y]) => disc(icon(id, 52), x, y, 84)).join("")}
      ${disc(icon(agent.icon, 70), agent.x, agent.y, 112, "agent")}
      ${satellites.map(([id, x, y]) => disc(tinted(id, 46), x, y, 76)).join("")}

      <div class="copy">
        <h1>Senior Full Stack<br /><span>&amp; AI Engineer</span></h1>
        <p class="sub">Agentic AI<i>•</i>RAG<i>•</i>MCP<i>•</i>Multi-cloud</p>
      </div>

      <div class="foot">
        <div class="site">${GLOBE}vaibhavmore.in</div>
        <div class="clouds">${clouds.map((id) => `<div class="disc flow" style="width:74px;height:74px">${icon(id, 44)}</div>`).join("")}</div>
      </div>
    </div>
  </body>
</html>
`;

writeFileSync("design/linkedin-banner.html", html);
console.log("Wrote design/linkedin-banner.html");
