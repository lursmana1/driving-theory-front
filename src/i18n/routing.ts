import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ka", "en", "ru"],
  defaultLocale: "ka",
  localePrefix: "as-needed",
  localeDetection: false,
});

/** Each language in its own words. */
export const LOCALE_NAMES = {
  ka: "ქართული",
  en: "English",
  ru: "Русский",
} satisfies Record<(typeof routing.locales)[number], string>;
