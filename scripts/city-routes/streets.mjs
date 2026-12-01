#!/usr/bin/env node
/* eslint-disable no-console -- CLI script */
/**
 * Street list per official exam route, read from the agency's map image by Gemini and checked against OpenStreetMap.
 *
 *   node scripts/city-routes/streets.mjs <city-slug> [--runs=2] [--model=gemini-3.8-flash]
 *
 * - Each map is sent `runs` times; runs that disagree are flagged.
 * - Every street name must exist in OSM for that city (exact, or the same name core), and each pair of
 *   neighbouring streets must touch in OSM (share a node). Anything else is flagged for a human check.
 * - Nothing is published: output goes to scripts/city-routes/.cache/streets/<city>.json for review.
 * - Paid: Gemini. Every request's tokens go to .cache/streets/usage.log; the run stops past MAX_USD.
 *   OSM (Overpass) is free and cached in .cache/<city>-roads.json.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const CACHE = path.join(ROOT, "scripts/city-routes/.cache");
const OUT_DIR = path.join(CACHE, "streets");
const RAW_DIR = path.join(CACHE, "sa-routes/raw");
const MAX_USD = 0.4;
// Conservative price guess for a Flash model (USD per 1M tokens); thinking tokens are billed as output.
const PRICE = { input: 1.0, output: 6.0 };

const args = Object.fromEntries(
  process.argv.slice(3).map((a) => a.replace(/^--/, "").split("=")).map(([k, v]) => [k, v ?? true]),
);
const city = process.argv[2];
const RUNS = Number(args.runs ?? 2);
const MODEL = args.model ?? "gemini-3.8-flash";
if (!city) {
  console.error("usage: node scripts/city-routes/streets.mjs <city-slug> [--runs=2] [--model=...]");
  process.exit(1);
}

const KEY = fs
  .readFileSync(path.join(ROOT, "scripts/tiktok/.env"), "utf8")
  .match(/^GEMINI_API_KEY=(.*)$/m)?.[1]
  ?.trim();
if (!KEY) throw new Error("GEMINI_API_KEY missing in scripts/tiktok/.env");

// City names and route list come from the site's own data.
const citiesTs = fs.readFileSync(path.join(ROOT, "src/CONSTS/cityRoutes.ts"), "utf8");
const kaName = citiesTs.match(new RegExp(`slug: "${city}", name: \\{ ka: "([^"]+)"`))?.[1];
const routes = JSON.parse(fs.readFileSync(path.join(ROOT, "src/data/cityRoutes/official.json"), "utf8"))[city];
if (!kaName || !routes) throw new Error(`unknown city ${city}`);

/** The lossless PNG from the agency PDF when we have it, else the site's WebP. */
function mapFile(route) {
  const raw = fs.readdirSync(RAW_DIR).find((f) => f.endsWith(`-${kaName}-${route.no}.png`));
  return raw ? path.join(RAW_DIR, raw) : path.join(ROOT, "public", route.image);
}

// ---------- OpenStreetMap ----------

async function osmRoads() {
  const file = path.join(CACHE, `${city}-roads.json`);
  if (fs.existsSync(file)) return JSON.parse(fs.readFileSync(file, "utf8"));
  // A box around the city centre (lat, lon, half-size in degrees) is far lighter for Overpass than a boundary area.
  const CENTRES = {
    rustavi: [41.55, 45.0, 0.05],
    telavi: [41.92, 45.475, 0.04],
    gori: [41.985, 44.11, 0.04],
    akhaltsikhe: [41.64, 42.98, 0.04],
    sachkhere: [42.345, 43.42, 0.03],
    kutaisi: [42.265, 42.7, 0.06],
    ozurgeti: [41.925, 42.005, 0.03],
    poti: [42.15, 41.67, 0.05],
    batumi: [41.63, 41.63, 0.06],
    zugdidi: [42.51, 41.87, 0.04],
  };
  const [lat, lon, d] = CENTRES[city];
  const q = `[out:json][timeout:60];
way["highway"]["name"](${lat - d},${lon - d},${lat + d},${lon + d});
out body;`;
  // Public Overpass servers are often busy: try the main one, then mirrors.
  const servers = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
    "https://overpass.private.coffee/api/interpreter",
  ];
  let json = null;
  for (const url of servers) {
    const res = await fetch(url, {
      method: "POST",
      body: new URLSearchParams({ data: q }),
      headers: { "User-Agent": "city-exam-routes-check/1.0" },
    }).catch(() => null);
    if (res?.ok) {
      json = await res.json();
      break;
    }
    console.log(`overpass ${url}: ${res?.status ?? "no answer"}, trying next`);
  }
  if (!json?.elements?.length) throw new Error("no OSM data (all Overpass servers failed or the city area was not found)");
  fs.writeFileSync(file, JSON.stringify(json));
  return json;
}

/** Name core for matching: no street-type words, no punctuation („შ. რუსთაველის ქუჩა“ → „რუსთაველის“). */
const TYPE_WORDS = /(ქუჩა|ქ\.|გამზირი|გამზ\.|ხეივანი|შესახვევი|ჩიხი|მოედანი|სანაპირო|გზატკეცილი|ბულვარი|აღმართი|დაღმართი|ქუჩის)/g;
const core = (s) =>
  s
    .replace(TYPE_WORDS, " ")
    .replace(/[„“"'.,()\-–—]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2)
    .at(-1) ?? "";

function buildOsmIndex(osm) {
  const byName = new Map(); // OSM name → Set(node ids)
  for (const el of osm.elements) {
    if (el.type !== "way") continue;
    const name = el.tags?.["name:ka"] ?? el.tags?.name;
    if (!name) continue;
    if (!byName.has(name)) byName.set(name, new Set());
    for (const n of el.nodes ?? []) byName.get(name).add(n);
  }
  const names = [...byName.keys()];
  /** Map label → OSM names: exact first, then the same name core. */
  const match = (label) => {
    if (byName.has(label)) return { kind: "exact", names: [label] };
    const c = core(label);
    const hits = c ? names.filter((n) => core(n) === c) : [];
    return hits.length ? { kind: "core", names: hits } : { kind: "none", names: [] };
  };
  const touches = (aNames, bNames) =>
    aNames.some((a) => bNames.some((b) => a === b || [...byName.get(a)].some((n) => byName.get(b).has(n))));
  return { match, touches, count: names.length };
}

// ---------- Gemini ----------

const SCHEMA = {
  type: "OBJECT",
  properties: {
    segments: {
      type: "ARRAY",
      description: "Streets the route drives along, in driving order from the start marker.",
      items: {
        type: "OBJECT",
        properties: {
          street: { type: "STRING", nullable: true, description: "Name exactly as printed on the map, or null if unreadable." },
          confidence: { type: "STRING", enum: ["high", "medium", "low"] },
        },
        required: ["street", "confidence"],
      },
    },
    notes: { type: "STRING" },
  },
  required: ["segments"],
};

const prompt = (no) =>
  `This is an official map of driving-test route №${no} in ${kaName}, Georgia, published by the Public Service Agency.
The route is the thick yellow line with green/blue direction arrows; the circle marker is the start and finish.
List, in driving order from the start, every street the route drives along. Merge consecutive stretches of the same street.
Use only street names that are printed on this map, copied exactly in Georgian as printed. If the route runs on a street
whose name is not printed or not readable, put null for that segment. Never guess a name from outside knowledge.`;

const usageLog = path.join(OUT_DIR, "usage.log");
let spent = 0;

async function ask(file, no) {
  if (spent > MAX_USD) throw new Error(`stopped: spent ~$${spent.toFixed(3)} > $${MAX_USD}`);
  const body = {
    contents: [
      {
        role: "user",
        parts: [
          { inlineData: { mimeType: file.endsWith(".png") ? "image/png" : "image/webp", data: fs.readFileSync(file).toString("base64") } },
          { text: prompt(no) },
        ],
      },
    ],
    generationConfig: { responseMimeType: "application/json", responseSchema: SCHEMA },
  };
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: "POST",
    headers: { "x-goog-api-key": KEY, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = await res.json();
  const u = json.usageMetadata ?? {};
  const inTok = u.promptTokenCount ?? 0;
  const outTok = (u.candidatesTokenCount ?? 0) + (u.thoughtsTokenCount ?? 0);
  const usd = (inTok * PRICE.input + outTok * PRICE.output) / 1e6;
  spent += usd;
  fs.appendFileSync(usageLog, `${new Date().toISOString()}\t${MODEL}\t${city}#${no}\tin=${inTok}\tout=${outTok}\t~$${usd.toFixed(4)}\n`);
  if (!res.ok) throw new Error(`gemini ${res.status}: ${JSON.stringify(json).slice(0, 300)}`);
  const text = json.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
  return JSON.parse(text);
}

/** Street names only, with consecutive duplicates merged. */
const seq = (run) =>
  run.segments.map((s) => s.street).filter((s, i, a) => i === 0 || s !== a[i - 1]);

// ---------- main ----------

fs.mkdirSync(OUT_DIR, { recursive: true });
const osm = buildOsmIndex(await osmRoads());
console.log(`${city}: ${routes.length} routes, ${osm.count} named streets in OSM, model ${MODEL}, ${RUNS} runs each`);

const result = { city, model: MODEL, runs: RUNS, date: new Date().toISOString().slice(0, 10), routes: [] };
for (const route of routes) {
  const file = mapFile(route);
  const runs = [];
  for (let i = 0; i < RUNS; i++) runs.push(await ask(file, route.no));
  const seqs = runs.map(seq);
  const agree = seqs.every((s) => JSON.stringify(s) === JSON.stringify(seqs[0]));
  const streets = seqs[0].map((name) => ({ name, osm: name ? osm.match(name) : { kind: "unreadable", names: [] } }));
  const gaps = [];
  for (let i = 1; i < streets.length; i++) {
    const [a, b] = [streets[i - 1].osm.names, streets[i].osm.names];
    if (a.length && b.length && !osm.touches(a, b)) gaps.push(`${streets[i - 1].name} → ${streets[i].name}`);
  }
  const flags = [
    ...(agree ? [] : ["runs disagree"]),
    ...streets.filter((s) => s.osm.kind === "none").map((s) => `not in OSM: ${s.name}`),
    ...streets.filter((s) => s.osm.kind === "unreadable").map(() => "unreadable segment"),
    ...gaps.map((g) => `streets don't touch in OSM: ${g}`),
  ];
  result.routes.push({ no: route.no, file: path.relative(ROOT, file), streets, otherRuns: seqs.slice(1), flags, raw: runs });
  console.log(`\n№${route.no} ${flags.length ? "⚠ " + flags.length + " flag(s)" : "✓ ok"}`);
  console.log("  " + streets.map((s) => `${s.name ?? "?"}${s.osm.kind === "core" ? ` [OSM: ${s.osm.names[0]}]` : s.osm.kind === "none" ? " [✗ OSM]" : ""}`).join(" → "));
  for (const [i, s] of seqs.slice(1).entries()) if (!agree) console.log(`  run ${i + 2}: ` + s.map((x) => x ?? "?").join(" → "));
  for (const f of flags) console.log("  ⚠ " + f);
}

fs.writeFileSync(path.join(OUT_DIR, `${city}.json`), JSON.stringify(result, null, 2));
console.log(`\nspent ~$${spent.toFixed(4)} (conservative estimate; exact tokens in ${path.relative(ROOT, usageLog)})`);
console.log(`saved ${path.relative(ROOT, path.join(OUT_DIR, `${city}.json`))}`);
