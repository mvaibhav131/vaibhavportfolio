/**
 * Bundles every Iconify icon referenced in src/ into src/data/generated/icons.json so the
 * site renders icons offline and instantly (no runtime calls to api.iconify.design).
 *
 * Usage: pnpm icons:build
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SRC = "src";
const OUT = "src/data/generated/icons.json";
const PREFIXES = [
  "logos",
  "simple-icons",
  "mdi",
  "noto",
  "devicon",
  "skill-icons",
  "tabler",
];
const pattern = new RegExp(`["'\`]((?:${PREFIXES.join("|")}):[a-z0-9-]+)["'\`]`, "g");

function* walk(dir) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (entry === "generated") continue;
    if (statSync(path).isDirectory()) yield* walk(path);
    else if (/\.(ts|tsx)$/.test(entry)) yield path;
  }
}

const used = new Map();
for (const file of walk(SRC)) {
  for (const [, id] of readFileSync(file, "utf8").matchAll(pattern)) {
    const [prefix, name] = id.split(":");
    if (!used.has(prefix)) used.set(prefix, new Set());
    used.get(prefix).add(name);
  }
}

const collections = [];
const missing = [];

for (const [prefix, names] of [...used].sort()) {
  const list = [...names].sort();
  const response = await fetch(
    `https://api.iconify.design/${prefix}.json?icons=${list.join(",")}`,
  );
  if (!response.ok)
    throw new Error(`Iconify API failed for ${prefix}: ${response.status}`);
  const data = await response.json();
  // Unknown prefixes come back as a bare number (404) instead of a collection object.
  if (!data || typeof data !== "object" || !data.icons) {
    missing.push(...list.map((name) => `${prefix}:${name} (unknown icon set)`));
    continue;
  }
  for (const name of data.not_found ?? []) missing.push(`${prefix}:${name}`);
  collections.push(data);
  console.log(
    `${prefix}: ${list.length - (data.not_found?.length ?? 0)}/${list.length} icons`,
  );
}

writeFileSync(OUT, `${JSON.stringify(collections)}\n`);
console.log(`Wrote ${OUT}`);

if (missing.length > 0) {
  console.error(`\nMissing icons - replace these ids:\n  ${missing.join("\n  ")}`);
  process.exitCode = 1;
}
