import type { AppLocale } from "@/CONSTS/subjects";
import {
  CITY_SPONSORS,
  SPONSORS,
  type AdSlotId,
  type Localized,
  type Sponsor,
} from "@/CONSTS/sponsors";

/** Georgia's country code: the sponsors' phones are local mobile numbers. */
const GEORGIA_CODE = "995";

/** Where a slot looks for its sponsor: the `city` slot has one per city, every other slot one for the whole site. */
export type AdPlace = { slot: AdSlotId; city?: string };

/** The deal booked for a place, running or not (see `runningSponsor`). */
export function slotSponsor(
  { slot, city }: AdPlace,
  sponsors: Partial<Record<AdSlotId, Sponsor>> = SPONSORS,
  citySponsors: Partial<Record<string, Sponsor>> = CITY_SPONSORS,
): Sponsor | undefined {
  if (slot !== "city") return sponsors[slot];
  return city ? citySponsors[city] : undefined;
}

/** The sponsor of a slot if its deal runs on `today` (dates are inclusive, compared as YYYY-MM-DD). */
export function runningSponsor(
  sponsor: Sponsor | undefined,
  today: Date = new Date(),
): Sponsor | null {
  if (!sponsor) return null;
  const day = today.toISOString().slice(0, 10);
  if (sponsor.from && day < sponsor.from) return null;
  if (sponsor.to && day > sponsor.to) return null;
  return sponsor;
}

/** The call link of a local number written with spaces („599 40 18 51“). */
export function callHref(phone: string): string {
  return `tel:+${GEORGIA_CODE}${phone.replace(/\D/g, "")}`;
}

/**
 * Indexes of the tickets an ad card follows: after every `every`-th ticket, at most `max`, never after the last
 * ticket (the page score and pagination sit there).
 */
export function adPositions(
  count: number,
  every: number,
  max: number,
): number[] {
  const positions: number[] = [];
  for (
    let after = every;
    after < count && positions.length < max;
    after += every
  ) {
    positions.push(after - 1);
  }
  return positions;
}

const isAppLocale = (locale: string): locale is AppLocale =>
  locale === "ka" || locale === "en" || locale === "ru";

/** Advertiser copy in the page's language; Georgian when the locale is unknown. */
export function localizedText(text: Localized, locale: string): string {
  return isAppLocale(locale) ? text[locale] : text.ka;
}
