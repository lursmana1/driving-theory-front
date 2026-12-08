import { EXAM_CITIES, examCityName } from "@/CONSTS/cityRoutes";

type FirstTryFees = { theoryFirst: number; cityExit: number };

/**
 * What category B costs when every exam passes on the first try. The yard exam has no fee of its own
 * (the agency only lists free exits every 7 days), so it adds nothing.
 */
export function firstTryCostGel(fees: FirstTryFees): number {
  return fees.theoryFirst + fees.cityExit;
}

/** The exam cities in the agency's order, as one readable list in the page's language. */
export function examCityList(locale: string): string {
  return EXAM_CITIES.map(
    (city) => examCityName(city.slug, locale) ?? city.slug,
  ).join(", ");
}

/** The guide's year for titles: the year the facts were last checked, not today's year. */
export function factsYear(checkedOn: string): string {
  return checkedOn.slice(0, 4);
}
