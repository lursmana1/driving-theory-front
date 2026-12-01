/** The 10 cities that hold the practical city exam (none in Tbilisi). Order = the agency's own list. */
export const EXAM_CITIES = [
  { slug: "rustavi", name: { ka: "რუსთავი", en: "Rustavi", ru: "Рустави" }, kaGen: "რუსთავის", kaLoc: "რუსთავში" },
  { slug: "telavi", name: { ka: "თელავი", en: "Telavi", ru: "Телави" }, kaGen: "თელავის", kaLoc: "თელავში" },
  { slug: "gori", name: { ka: "გორი", en: "Gori", ru: "Гори" }, kaGen: "გორის", kaLoc: "გორში" },
  { slug: "akhaltsikhe", name: { ka: "ახალციხე", en: "Akhaltsikhe", ru: "Ахалцихе" }, kaGen: "ახალციხის", kaLoc: "ახალციხეში" },
  { slug: "sachkhere", name: { ka: "საჩხერე", en: "Sachkhere", ru: "Сачхере" }, kaGen: "საჩხერის", kaLoc: "საჩხერეში" },
  { slug: "kutaisi", name: { ka: "ქუთაისი", en: "Kutaisi", ru: "Кутаиси" }, kaGen: "ქუთაისის", kaLoc: "ქუთაისში" },
  { slug: "ozurgeti", name: { ka: "ოზურგეთი", en: "Ozurgeti", ru: "Озургети" }, kaGen: "ოზურგეთის", kaLoc: "ოზურგეთში" },
  { slug: "poti", name: { ka: "ფოთი", en: "Poti", ru: "Поти" }, kaGen: "ფოთის", kaLoc: "ფოთში" },
  { slug: "batumi", name: { ka: "ბათუმი", en: "Batumi", ru: "Батуми" }, kaGen: "ბათუმის", kaLoc: "ბათუმში" },
  { slug: "zugdidi", name: { ka: "ზუგდიდი", en: "Zugdidi", ru: "Зугдиди" }, kaGen: "ზუგდიდის", kaLoc: "ზუგდიდში" },
] as const;

export type ExamCitySlug = (typeof EXAM_CITIES)[number]["slug"];
export type ExamCityLocale = "ka" | "en" | "ru";

export const cityRouteHref = (slug: string) => `/city-exam/${slug}`;

/** Hub with all 10 cities and the routes by category. A static segment, so it wins over `[city]`. */
export const CITY_ROUTES_HUB_HREF = "/city-exam/routes";

export function examCityName(slug: string, locale: string): string | null {
  const city = EXAM_CITIES.find((c) => c.slug === slug);
  if (!city) return null;
  return city.name[(["ka", "en", "ru"].includes(locale) ? locale : "ka") as ExamCityLocale];
}

/** Name for "<city>'s routes" headings: Georgian genitive („რუსთავის“); en/ru use the plain name. */
export function examCityGenitive(slug: string, locale: string): string | null {
  const city = EXAM_CITIES.find((c) => c.slug === slug);
  if (!city) return null;
  return locale === "ka" ? city.kaGen : examCityName(slug, locale);
}

/** "in <city>": Georgian locative („რუსთავში“); en/ru use the plain name (the copy adds "in" / "в"). */
export function examCityLocative(slug: string, locale: string): string | null {
  const city = EXAM_CITIES.find((c) => c.slug === slug);
  if (!city) return null;
  return locale === "ka" ? city.kaLoc : examCityName(slug, locale);
}

/** Official route files: sa.gov.ge → „ნორმატიული აქტები“, order №598 annexes. Re-check every 1–2 months. */
export const CITY_ROUTES_SOURCE_URL = "https://www.sa.gov.ge/d/normativeacts";
