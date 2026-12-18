/**
 * Generates the app icons (home-screen / install icon, Apple touch icon and favicon PNG) from the VM badge,
 * and the Windows tile icons from the profile photo.
 * Run `pnpm icons:pwa` after changing the badge, the brand gradient or the photo; the PNGs are committed.
 *
 * Every icon is a rounded tile with transparent corners, so none of them shows up as a sharp square.
 *
 *  - icon-192 / icon-512    the tile as-is, for launchers that draw the icon unchanged
 *  - icon-maskable-512      same tile with the letters kept inside the safe zone (Android may crop it further)
 *  - apple-touch-icon       180px tile (iOS applies its own rounded mask on top)
 *  - icon-96                browser favicon fallback
 *  - ms-icon-*              Windows / Edge pinned-site tiles: the profile photo, cropped to a rounded square
 */
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const OUT = "public/icons";
const PHOTO = "src/assets/images/vaibhavmore_hd.png";

const LETTERS =
  "M2 4h8.5L18 27 25.5 4H34L22 36H14ZM38 36V4h8.5L54 22 61.5 4H70v32h-8V17.5L57 29h-6l-5-11.5V36Z";

// About 22.5% of the canvas, which matches the corner shape of iOS and most Android launchers.
const RADIUS = 115;

/** @param {{ scale: number }} options letters are 72x40 units, scaled and centred on a 512 canvas */
function badge({ scale }) {
  const x = (512 - 72 * scale) / 2;
  const y = (512 - 40 * scale) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#8b5cf6"/>
      <stop offset="1" stop-color="#d946ef"/>
    </linearGradient>
    <clipPath id="c"><rect width="512" height="512" rx="${RADIUS}"/></clipPath>
  </defs>
  <g clip-path="url(#c)">
    <rect width="512" height="512" fill="url(#g)"/>
    <rect width="512" height="256" fill="#fff" opacity="0.1"/>
  </g>
  <path d="${LETTERS}" transform="translate(${x} ${y + 6}) scale(${scale})" fill="#000" opacity="0.16"/>
  <path d="${LETTERS}" transform="translate(${x} ${y}) scale(${scale})" fill="#fff"/>
</svg>`;
}

const icons = [
  { file: "icon-192.png", size: 192, svg: badge({ scale: 4.4 }) },
  { file: "icon-512.png", size: 512, svg: badge({ scale: 4.4 }) },
  // The safe zone is the centre circle, 80% of the canvas: the letters' corners must stay inside it.
  { file: "icon-maskable-512.png", size: 512, svg: badge({ scale: 4 }) },
  { file: "apple-touch-icon.png", size: 180, svg: badge({ scale: 4.4 }) },
  { file: "icon-96.png", size: 96, svg: badge({ scale: 4.4 }) },
];

mkdirSync(OUT, { recursive: true });
for (const { file, size, svg } of icons) {
  const info = await sharp(Buffer.from(svg), { density: 192 })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toFile(join(OUT, file));
  console.log(
    `${join(OUT, file)} (${info.width}x${info.height}, ${(info.size / 1024).toFixed(1)} KB)`,
  );
}

// The portrait is a circle on a flat background, so a plain square crop leaves dark corners. Trim to the circle,
// then keep a square from it, nudged up so the top of the head fits (the rounded corners cut off the little
// that falls outside the circle).
const portrait = await sharp(PHOTO)
  .trim({ threshold: 12 })
  .toBuffer({ resolveWithObject: true });
const side = Math.round(portrait.info.width * 0.69);
const square = await sharp(portrait.data)
  .extract({
    left: Math.round((portrait.info.width - side) / 2),
    top: Math.round((portrait.info.height - side) / 2 - portrait.info.height * 0.065),
    width: side,
    height: side,
  })
  .toBuffer();

for (const size of [70, 144, 150, 310]) {
  const file = `ms-icon-${size}x${size}.png`;
  const corners = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${(size * RADIUS) / 512}"/></svg>`,
  );
  const info = await sharp(square)
    .resize(size, size)
    .composite([{ input: corners, blend: "dest-in" }])
    .png({ compressionLevel: 9 })
    .toFile(join(OUT, file));
  console.log(
    `${join(OUT, file)} (${info.width}x${info.height}, ${(info.size / 1024).toFixed(1)} KB)`,
  );
}
