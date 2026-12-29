/**
 * Builds the app icons in `public/icons` from `mark.svg` (the P of the logo, without the ®):
 *   node scripts/icons/build.mjs
 * The Android app takes the same files (`Desktop/prava-android`, `twa-manifest.json`).
 */
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const MARK = fileURLToPath(new URL("mark.svg", import.meta.url));
const OUT = fileURLToPath(new URL("../../public/icons/", import.meta.url));
/** `--brand-500` in globals.css. */
const BLUE = "#2c5d8c";
const TRANSPARENT = "#0000";

/** `markShare`: the height of the P against the icon. */
const ICONS = [
  { file: "icon-192.png", size: 192, markShare: 0.5, background: BLUE },
  { file: "icon-512.png", size: 512, markShare: 0.5, background: BLUE },
  // Android cuts the edges of this one to the phone's icon shape.
  {
    file: "icon-maskable-512.png",
    size: 512,
    markShare: 0.4,
    background: BLUE,
  },
  // Status bar and reminders: Android uses only the outline and colours it itself.
  {
    file: "icon-monochrome-512.png",
    size: 512,
    markShare: 0.84,
    background: TRANSPARENT,
  },
];

await Promise.all(
  ICONS.map(async ({ file, size, markShare, background }) => {
    const mark = await sharp(MARK, { density: 300 })
      .resize({ height: Math.round(size * markShare) })
      .toBuffer();
    await sharp({
      create: { width: size, height: size, channels: 4, background },
    })
      .composite([{ input: mark }])
      .png({ compressionLevel: 9 })
      .toFile(OUT + file);
  }),
);
