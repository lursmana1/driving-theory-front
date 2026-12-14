import {
  EXAM_YARDS,
  YARD_ELEMENT_IDS,
  type ExamYard,
} from "@/data/yardExam/yards";
import { YARD_MAPS, type YardMap } from "@/data/yardExam/yardMaps";
import { EXAM_CITIES } from "@/CONSTS/cityRoutes";

export const YARD_EXAM_HREF = "/yard-exam";

/** URL of one yard's page. */
export const examYardHref = (slug: string) => `${YARD_EXAM_HREF}/${slug}`;

/** The yard with this slug, or null for an unknown one (the page then 404s). */
export function getExamYard(slug: string): ExamYard | null {
  return EXAM_YARDS.find((yard) => yard.slug === slug) ?? null;
}

/**
 * Name forms for the copy: plain name, genitive („გორის“) and locative („გორში“).
 * Only Georgian declines the name; en/ru copy adds "in" / "в" itself.
 */
export function examYardNames(yard: ExamYard, locale: string) {
  if (locale === "en" || locale === "ru") {
    const city = yard.name[locale];
    return { city, cityGen: city, cityLoc: city };
  }
  return { city: yard.name.ka, cityGen: yard.kaGen, cityLoc: yard.kaLoc };
}

/** True when the order lists each of the six elements exactly once. */
export function isCompleteYardOrder(order: readonly string[]): boolean {
  return (
    order.length === YARD_ELEMENT_IDS.length &&
    YARD_ELEMENT_IDS.every((id) => order.includes(id))
  );
}

/** Whether the city also has official city-exam routes, so its yard page can link to them. */
export function yardHasCityRoutes(slug: string): boolean {
  return EXAM_CITIES.some((city) => city.slug === slug);
}

/** The yard's own plan, or null when we have not drawn one yet. */
export function getYardMap(slug: string): YardMap | null {
  return YARD_MAPS[slug] ?? null;
}

/** True when the start spot and every element's area lie fully inside the plan. */
export function isYardMapInside(map: YardMap): boolean {
  const start = map.start
    ? [
        {
          x: map.start.x - map.start.rx,
          y: map.start.y - map.start.ry,
          w: map.start.rx * 2,
          h: map.start.ry * 2,
        },
      ]
    : [];
  const top = map.top ?? 0;
  const moreAreas = Object.values(map.moreAreas ?? {}).flat();
  return [...Object.values(map.elements), ...moreAreas, ...start].every(
    (box) =>
      box.x >= 0 &&
      box.y >= top &&
      box.x + box.w <= map.width &&
      box.y + box.h <= top + map.height,
  );
}
