import audio from "@/data/signs/audio.json";
import en from "@/data/signs/tutor/en.json";
import ka from "@/data/signs/tutor/ka.json";
import ru from "@/data/signs/tutor/ru.json";
import type { AppSignGroup, Sign, SignKind } from "@/lib/types/signs";
import { getSignGroups, getSigns } from "./signs";

/** Server only, like `signs.ts`: the page passes one language to the browser. */
const TEXTS: Record<string, Record<string, string>> = { ka, en, ru };
/** File names by sign and language, from `scripts/signs/import-audio.mjs`. */
const AUDIO: Record<string, Record<string, string>> = audio;
const AUDIO_BASE = "https://prava-ge-assets.s3.eu-north-1.amazonaws.com/audio";

/** Pictures in a group's row; a marking is a piece of road, twice as wide. */
const EXAMPLES = { sign: 5, marking: 3 } satisfies Record<SignKind, number>;

/** Pictures from the whole group, not only its first signs. Sheets of several signs would be too small to read. */
function exampleImages(signs: readonly Sign[], count: number): string[] {
  const single = signs.filter(({ wide }) => !wide);
  return Array.from(
    { length: count },
    (_, i) => single[Math.floor((i * single.length) / count)].image,
  );
}

/** Every group with its signs, their short texts and recordings. Markings have only a number: `markingName`. */
export function getAppSignGroups(
  locale: string,
  markingName: (number: string) => string,
): AppSignGroup[] {
  const lang = locale in TEXTS ? locale : "ka";
  const signs = getSigns(locale);
  return getSignGroups().map(({ id, kind }) => {
    const own = signs.filter(({ group }) => group === id);
    return {
      id,
      kind,
      examples: exampleImages(own, EXAMPLES[kind]),
      signs: own.map(({ slug, number, name, image, wide }) => ({
        slug,
        number,
        name: name || markingName(number),
        image,
        shape: wide ? "sheet" : kind,
        text: TEXTS[lang][slug],
        audio: `${AUDIO_BASE}/${lang}/${AUDIO[slug][lang]}.webm`,
      })),
    };
  });
}
