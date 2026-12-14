/**
 * Generates WebP versions of the large images so visitors on slow networks download ~90% less.
 *
 *  - public/project-posters/*.png|jpg -> <name>.webp (1200px) and <name>-640.webp (phones)
 *  - src/assets/images/*.png|jpg (over 100 KB) -> <name>.webp (max 640px, used for logos/photos)
 *
 * The app picks the .webp automatically when it exists and falls back to the original otherwise.
 * Existing outputs that are newer than their source are skipped, so it is safe to run repeatedly
 * (CI runs it before every build).
 *
 * Usage: pnpm assets:optimize [--dir <path> --width <px>]   (custom directory mode writes <name>.webp)
 */
import { existsSync, readdirSync, statSync } from "node:fs";
import { basename, extname, join } from "node:path";
import sharp from "sharp";

const SOURCE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg"]);

function isFresh(source, output) {
  return existsSync(output) && statSync(output).mtimeMs >= statSync(source).mtimeMs;
}

async function convert(directory, { widths, minBytes = 0 }) {
  if (!existsSync(directory)) return;
  for (const file of readdirSync(directory)) {
    const extension = extname(file).toLowerCase();
    const source = join(directory, file);
    if (!SOURCE_EXTENSIONS.has(extension) || statSync(source).size < minBytes) continue;

    for (const { width, suffix } of widths) {
      const output = join(directory, `${basename(file, extension)}${suffix}.webp`);
      if (isFresh(source, output)) continue;
      const info = await sharp(source)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 80, effort: 5 })
        .toFile(output);
      console.log(`${source} -> ${output} (${(info.size / 1024).toFixed(0)} KB)`);
    }
  }
}

const args = process.argv.slice(2);
const dirIndex = args.indexOf("--dir");

if (dirIndex !== -1) {
  const widthIndex = args.indexOf("--width");
  const width = widthIndex !== -1 ? Number(args[widthIndex + 1]) : 1200;
  await convert(args[dirIndex + 1], { widths: [{ width, suffix: "" }] });
} else {
  await convert("public/project-posters", {
    widths: [
      { width: 1200, suffix: "" },
      { width: 640, suffix: "-640" },
    ],
  });
  await convert("src/assets/images", {
    widths: [{ width: 640, suffix: "" }],
    minBytes: 100 * 1024,
  });
}
