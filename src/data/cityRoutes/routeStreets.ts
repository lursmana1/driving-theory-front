import "server-only";
import type { AppLocale } from "@/CONSTS/subjects";
import { routing } from "@/i18n/routing";

type Street = Record<AppLocale, string>;

/**
 * The streets of one official route in driving order, read by hand from the agency's map and checked
 * against OpenStreetMap: every name exists there and each pair of neighbouring streets meets.
 * A short link with no label on any of the city's maps is left out.
 */
type RouteStreets = {
  /** `source.date` of the map the list was read from; a newer map in official.json fails the test until it is re-read */
  mapDate: string;
  streets: Street[];
};

/** OSM's ka / en / ru names without the first name, the way people say them („ჭავჭავაძის გამზირი“). */
const GORI = {
  sukhishvili: { ka: "სუხიშვილის ქუჩა", en: "Sukhishvili Street", ru: "улица Сухишвили" },
  tbilisi: { ka: "თბილისის ქუჩა", en: "Tbilisi Street", ru: "Тбилисская улица" },
  kutaisi: { ka: "ქუთაისის ქუჩა", en: "Kutaisi Street", ru: "Кутаисская улица" },
  parnavazi: { ka: "ფარნავაზის ქუჩა", en: "Parnavaz Street", ru: "улица Фарнаваза" },
  stalin: { ka: "სტალინის გამზირი", en: "Stalin Avenue", ru: "проспект Сталина" },
  chavchavadze: { ka: "ჭავჭავაძის გამზირი", en: "Chavchavadze Avenue", ru: "проспект Чавчавадзе" },
  aghmashenebeli: { ka: "აღმაშენებლის გამზირი", en: "Aghmashenebeli Avenue", ru: "проспект Агмашенебели" },
  guramishvili: { ka: "გურამიშვილის ქუჩა", en: "Guramishvili Street", ru: "улица Гурамишвили" },
  amilakhvari: { ka: "ამილახვარის ქუჩა", en: "Amilakhvari Street", ru: "улица Амилахвари" },
  samepo: { ka: "სამეფო ქუჩა", en: "Samepo Street", ru: "улица Самепо" },
  tamarMepe: { ka: "თამარ მეფის ქუჩა", en: "Tamar Mepe Street", ru: "улица Тамар Мепе" },
  barnovi: { ka: "ბარნოვის ქუჩა", en: "Barnovi Street", ru: "улица Барнова" },
  // OSM only transliterates this one („Dzmebi Romelashvilebi“); ძმები = brothers.
  romelashvili: {
    ka: "ძმები რომელაშვილების ქუჩა",
    en: "Romelashvili Brothers Street",
    ru: "улица Братьев Ромелашвили",
  },
} satisfies Record<string, Street>;

/**
 * Street lists per city and route number. Read 2026-12-11 (Gori); method and open points in
 * `plans/city-routes-data.md` → "Street descriptions". Cities without a list show no line.
 */
export const ROUTE_STREETS: Partial<Record<string, Record<number, RouteStreets>>> = {
  gori: {
    1: {
      mapDate: "2026-10-27",
      streets: [
        GORI.sukhishvili,
        GORI.tbilisi,
        GORI.kutaisi,
        GORI.stalin,
        GORI.chavchavadze,
        GORI.guramishvili,
        GORI.amilakhvari,
        GORI.samepo,
        GORI.chavchavadze,
        GORI.stalin,
        GORI.tamarMepe,
        GORI.aghmashenebeli,
        GORI.chavchavadze,
        GORI.stalin,
        GORI.parnavazi,
        GORI.sukhishvili,
      ],
    },
    2: {
      mapDate: "2026-10-27",
      streets: [
        GORI.sukhishvili,
        GORI.tbilisi,
        GORI.kutaisi,
        GORI.stalin,
        GORI.chavchavadze,
        GORI.guramishvili,
        GORI.barnovi,
        GORI.romelashvili,
        GORI.tamarMepe,
        GORI.aghmashenebeli,
        GORI.sukhishvili,
      ],
    },
    3: {
      mapDate: "2026-07-21",
      streets: [
        GORI.sukhishvili,
        GORI.aghmashenebeli,
        GORI.tamarMepe,
        GORI.stalin,
        GORI.kutaisi,
        GORI.stalin,
        GORI.chavchavadze,
        GORI.stalin,
        GORI.tamarMepe,
        GORI.aghmashenebeli,
        GORI.sukhishvili,
      ],
    },
    4: {
      mapDate: "2026-07-21",
      streets: [
        GORI.sukhishvili,
        GORI.aghmashenebeli,
        GORI.chavchavadze,
        GORI.stalin,
        GORI.barnovi,
        GORI.guramishvili,
        GORI.tamarMepe,
        GORI.samepo,
        GORI.chavchavadze,
        GORI.stalin,
        GORI.tamarMepe,
        GORI.aghmashenebeli,
        GORI.sukhishvili,
      ],
    },
  },
};

/** One route's streets as „A → B → C“ in the page's language (Georgian for an unknown locale), or undefined when not read yet. */
export function routeStreetLine(city: string, no: number, locale: string): string | undefined {
  const lang = routing.locales.find((l) => l === locale) ?? routing.defaultLocale;
  return ROUTE_STREETS[city]?.[no]?.streets.map((street) => street[lang]).join(" → ");
}
