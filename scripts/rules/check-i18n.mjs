/* eslint-disable no-console -- CLI script */
/**
 * Checks the en / ru rule-card texts against the Georgian source:
 *   - every card in `src/data/rules/<subject>.json` has `text.en` and `text.ru`
 *     with a non-empty title and body (what the backend `db:seed-cards` writes);
 *   - `src/data/rules/tutor/{en,ru}.json` has a text for every card id and no
 *     ids the cards don't have;
 *   - no placeholder, no Georgian letters left, and the numbers (sign numbers,
 *     distances, speeds) of the ka text appear in the translation.
 *
 *   node scripts/rules/check-i18n.mjs        # exit code 1 on any problem
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const RULES = path.join(ROOT, "src/data/rules");
const LANGS = ["en", "ru"];
const GEORGIAN = /[Ⴀ-ჿ]/;
const PLACEHOLDER = /\b(TODO|TBD|FIXME|XXX)\b|\?\?\?/;

const readJson = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
const numbers = (s) => (s.match(/\d+(?:[.,]\d+)*/g) ?? []).map((n) => n.replace(",", "."));

const problems = [];
const cards = [];
for (const f of fs.readdirSync(RULES).filter((f) => f.endsWith(".json"))) {
  for (const c of readJson(path.join(RULES, f)).cards) cards.push({ file: f, ...c });
}
const tutorKa = readJson(path.join(RULES, "tutor/ka.json"));

for (const lang of LANGS) {
  const tutorPath = path.join(RULES, `tutor/${lang}.json`);
  const tutor = fs.existsSync(tutorPath) ? readJson(tutorPath) : {};
  let ok = 0;
  for (const c of cards) {
    const t = c.text[lang];
    const tt = tutor[c.id];
    const bad = [];
    if (!t?.title?.trim() || !t?.body?.trim()) bad.push("no title/body");
    if (!tt?.trim()) bad.push("no tutor text");
    for (const s of [t?.title, t?.body, tt]) {
      if (s && GEORGIAN.test(s)) bad.push("Georgian letters left");
      if (s && PLACEHOLDER.test(s)) bad.push("placeholder");
    }
    if (tt) {
      const have = new Set(numbers(tt));
      const lost = numbers(tutorKa[c.id] ?? "").filter((n) => !have.has(n));
      if (lost.length) bad.push(`numbers missing: ${[...new Set(lost)].join(", ")}`);
    }
    if (bad.length) problems.push(`${lang} ${c.id} (${c.file}): ${[...new Set(bad)].join("; ")}`);
    else ok++;
  }
  const ids = new Set(cards.map((c) => c.id));
  for (const id of Object.keys(tutor)) {
    if (!ids.has(id)) problems.push(`${lang} tutor/${lang}.json: unknown id ${id}`);
  }
  console.log(`${lang}: ${ok}/${cards.length} cards complete`);
}

if (problems.length) {
  console.log(problems.join("\n"));
  process.exit(1);
}
