/*
 * The 11 exam yards and the order their six elements are driven in.
 * The agency publishes no per-yard data, so the order comes from driving schools' published yard schemes
 * (read 2026-12-09: emsi.ge for 10 yards, ritmi.ge for Rustavi), compared with yard simulators and footage on 2026-12-13.
 * Kutaisi follows those instead of emsi.ge, whose scheme puts the zigzag second; it is driven last.
 * The exam rules say the in-car system or the examiner calls each element, so the page presents this as the usual order,
 * not a rule. One scheme is not enough: re-check every 1–2 months against a second source.
 * Our own pages never show their drawings.
 */

export const YARD_ELEMENT_IDS = [
  "parallel",
  "zigzag",
  "deadend",
  "garage",
  "figure8",
  "hill",
] as const;

/** One of the six yard elements; the ids match `elements[].id` in `src/data/yardExam/*.json`. */
export type YardElementId = (typeof YARD_ELEMENT_IDS)[number];

export type ExamYard = {
  slug: string;
  name: { ka: string; en: string; ru: string };
  /** Georgian genitive („გორის“) and locative („გორში“) for the copy. */
  kaGen: string;
  kaLoc: string;
  order: readonly YardElementId[];
};

/** When the orders below were last compared with their sources (shown on the page). */
export const YARD_ORDER_CHECKED = "2026-12-13";

export const EXAM_YARDS = [
  {
    slug: "rustavi",
    name: { ka: "რუსთავი", en: "Rustavi", ru: "Рустави" },
    kaGen: "რუსთავის",
    kaLoc: "რუსთავში",
    order: ["garage", "zigzag", "deadend", "figure8", "hill", "parallel"],
  },
  {
    slug: "kutaisi",
    name: { ka: "ქუთაისი", en: "Kutaisi", ru: "Кутаиси" },
    kaGen: "ქუთაისის",
    kaLoc: "ქუთაისში",
    order: ["parallel", "garage", "hill", "deadend", "figure8", "zigzag"],
  },
  {
    slug: "gori",
    name: { ka: "გორი", en: "Gori", ru: "Гори" },
    kaGen: "გორის",
    kaLoc: "გორში",
    order: ["parallel", "garage", "zigzag", "figure8", "deadend", "hill"],
  },
  {
    slug: "batumi",
    name: { ka: "ბათუმი", en: "Batumi", ru: "Батуми" },
    kaGen: "ბათუმის",
    kaLoc: "ბათუმში",
    order: ["parallel", "hill", "garage", "figure8", "deadend", "zigzag"],
  },
  {
    slug: "telavi",
    name: { ka: "თელავი", en: "Telavi", ru: "Телави" },
    kaGen: "თელავის",
    kaLoc: "თელავში",
    order: ["zigzag", "garage", "figure8", "deadend", "parallel", "hill"],
  },
  {
    slug: "zugdidi",
    name: { ka: "ზუგდიდი", en: "Zugdidi", ru: "Зугдиди" },
    kaGen: "ზუგდიდის",
    kaLoc: "ზუგდიდში",
    order: ["garage", "figure8", "parallel", "deadend", "zigzag", "hill"],
  },
  {
    slug: "poti",
    name: { ka: "ფოთი", en: "Poti", ru: "Поти" },
    kaGen: "ფოთის",
    kaLoc: "ფოთში",
    order: ["parallel", "hill", "deadend", "garage", "figure8", "zigzag"],
  },
  {
    slug: "ozurgeti",
    name: { ka: "ოზურგეთი", en: "Ozurgeti", ru: "Озургети" },
    kaGen: "ოზურგეთის",
    kaLoc: "ოზურგეთში",
    order: ["parallel", "hill", "zigzag", "deadend", "garage", "figure8"],
  },
  {
    slug: "akhaltsikhe",
    name: { ka: "ახალციხე", en: "Akhaltsikhe", ru: "Ахалцихе" },
    kaGen: "ახალციხის",
    kaLoc: "ახალციხეში",
    order: ["zigzag", "garage", "parallel", "hill", "figure8", "deadend"],
  },
  {
    slug: "sachkhere",
    name: { ka: "საჩხერე", en: "Sachkhere", ru: "Сачхере" },
    kaGen: "საჩხერის",
    kaLoc: "საჩხერეში",
    order: ["parallel", "zigzag", "garage", "figure8", "deadend", "hill"],
  },
  {
    slug: "akhalkalaki",
    name: { ka: "ახალქალაქი", en: "Akhalkalaki", ru: "Ахалкалаки" },
    kaGen: "ახალქალაქის",
    kaLoc: "ახალქალაქში",
    order: ["parallel", "zigzag", "garage", "figure8", "deadend", "hill"],
  },
] as const satisfies readonly ExamYard[];

export type ExamYardSlug = (typeof EXAM_YARDS)[number]["slug"];
