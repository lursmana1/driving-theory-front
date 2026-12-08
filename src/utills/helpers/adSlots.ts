import type { AppLocale } from "@/CONSTS/subjects";
import type { Localized, Sponsor } from "@/CONSTS/sponsors";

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
