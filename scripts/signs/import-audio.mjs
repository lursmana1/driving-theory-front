// The recordings of the sign texts (src/data/signs/tutor/<lang>.json) → src/data/signs/audio.json (server only):
//   { "<slug>": { "ka": "card_…", "en": "card_…", "ru": "card_…" } }, file names in the S3 folder audio/<lang>/.
// The backend records and uploads them (`npm run audio:cards`) and keeps the links in its card tables; its SQL export
// (scripts/export-cards-sql.ts there) is the source here.
//   node scripts/signs/import-audio.mjs [path to the export]
/* eslint-disable no-console -- CLI script */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
const EXPORT =
  process.argv[2] ??
  path.join(ROOT, "../nneesstt/scripts/sql/07-study-plan-cards-2026-11.sql");
const DATA = path.join(ROOT, "src/data/signs");

const sql = fs.readFileSync(EXPORT, "utf8");
const { signs } = JSON.parse(
  fs.readFileSync(path.join(DATA, "signs.json"), "utf8"),
);

// learning_cards: ('sign-1.14', 'sign', …, '/images/signs/1/1.14.svg', …). The picture is what both sides share.
const CARD =
  /\(E'((?:sign|marking)-[^']+)', E'(?:sign|marking)', [^,]+, [^,]+, E'([^']+)'/g;
const imageByCard = new Map(
  [...sql.matchAll(CARD)].map(([, card, image]) => [card, image]),
);
const slugByImage = new Map(signs.map(({ image, slug }) => [image, slug]));

// learning_card_texts: one line per card and language, the audio link at its end.
const TEXT =
  /^\s*\(E'((?:sign|marking)-[^']+)', E'(\w\w)', .*\/audio\/\2\/(card_\w+)\.webm/gm;
const audio = Object.fromEntries(signs.map(({ slug }) => [slug, {}]));
for (const [, card, lang, file] of sql.matchAll(TEXT)) {
  const slug = slugByImage.get(imageByCard.get(card));
  if (slug) audio[slug][lang] = file;
}

fs.writeFileSync(
  path.join(DATA, "audio.json"),
  `${JSON.stringify(audio, null, 1)}\n`,
);
const count = Object.values(audio).flatMap((files) => Object.keys(files));
console.log(`${signs.length} signs, ${count.length} recordings`);
