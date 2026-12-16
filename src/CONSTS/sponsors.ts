import type { AppLocale } from "@/CONSTS/subjects";

/**
 * Ad slots and who is shown in them. A deal is one entry in `SPONSORS` or `CITY_SPONSORS` (no backend).
 * Slots, prices and the rules: `plans/advertising.md`, `plans/ad-numbers-2026-12.md`. Ads never go inside an exam,
 * a day test, a lesson, the mistake review or /practice, and never above the fold on the landing page.
 */
export type AdSlotId =
  | "tickets"
  | "result"
  | "practical"
  | "city"
  | "plan"
  | "landing"
  | "signs"
  | "picker"
  | "blog";

/**
 * `card`: a partner card with a call button. `strip`: one line with the brand and a call link.
 * `banner`: a large partner block (the whole-site partner on the landing page).
 */
export type AdVariant = "card" | "strip" | "banner";

export type Localized = Record<AppLocale, string>;

export type Sponsor = {
  /** Brand name as the advertiser writes it; also the brand in the Umami ad events. */
  brand: string;
  /** Square logo file under /public; shown as a circle (the schools' logos are round emblems). */
  logo: string;
  /** Where the advertiser works (cities), shown under the brand next to the phone. */
  place: Localized;
  /** Georgian mobile number as people write it („599 40 18 51“): shown under the brand, the call button dials it. */
  phone: string;
  title: Localized;
  text: Localized;
  /** Inclusive ISO dates (YYYY-MM-DD); outside them the slot renders nothing. */
  from?: string;
  to?: string;
};

export const AD_SLOT_VARIANT = {
  tickets: "card",
  result: "card",
  practical: "card",
  city: "card",
  plan: "card",
  landing: "banner",
  signs: "strip",
  picker: "card",
  blog: "card",
} satisfies Record<AdSlotId, AdVariant>;

/** In the tickets list: one card after every this many tickets, at most `max` per page. */
export const TICKETS_AD_EVERY = 4;
export const TICKETS_AD_MAX = 2;

/**
 * Gori driving school „რბოლა“, the general-partner deal in talks (12-15, `plans/driving-schools-sales-plan.md`):
 * Gori pages, tickets, the study plan and the landing banner. The copy is ours until the school sends its own.
 */
const RBOLA = {
  brand: "ავტოსკოლა „რბოლა“",
  logo: "/images/sponsors/rbola.jpg",
  place: { ka: "გორი", en: "Gori", ru: "Гори" },
  phone: "599 40 18 51",
} as const satisfies Partial<Sponsor>;

/** The medical certificate's form number; word joiners keep it on one line (it broke after the „/“ on phones). */
const FORM_100: Localized = {
  ka: "IV-\u2060100/\u2060ა",
  en: "IV-\u2060100/\u2060a",
  ru: "IV-\u2060100/\u2060а",
};

/** Theory stays on prava.ge; the school offers what can't be done online (agreed on the 12-15 call). */
const RBOLA_THEORY_PAGES: Sponsor = {
  ...RBOLA,
  title: {
    ka: "ჯანმრთელობის ცნობა და პრაქტიკა გორში",
    en: "Health certificate and driving lessons in Gori",
    ru: "Медсправка и практика вождения в Гори",
  },
  text: {
    ka: `თეორიას აქ სწავლობ, ჩვენთან კი აიღებ ცნობას (ფორმა ${FORM_100.ka}) და მოემზადები მოედნისა და ქალაქის გამოცდისთვის.`,
    en: `You learn the theory here. With us you get the certificate (form ${FORM_100.en}) and get ready for the yard and city exams.`,
    ru: `Теорию учишь здесь, а у нас получишь справку (форма ${FORM_100.ru}) и подготовишься к площадке и городу.`,
  },
};

export const SPONSORS: Partial<Record<AdSlotId, Sponsor>> = {
  tickets: RBOLA_THEORY_PAGES,
  plan: RBOLA_THEORY_PAGES,
  landing: RBOLA_THEORY_PAGES,
};

/** The `city` slot: one school per exam city, on that city's route page and yard page. */
export const CITY_SPONSORS: Partial<Record<string, Sponsor>> = {
  gori: {
    ...RBOLA,
    title: {
      ka: "ვარჯიში გორის საგამოცდო მარშრუტებზე",
      en: "Practice on the Gori exam routes",
      ru: "Практика на экзаменационных маршрутах Гори",
    },
    text: {
      ka: `ინსტრუქტორთან ერთად ივარჯიშებ მოედანზე და ქალაქის მარშრუტებზე. ჯანმრთელობის ცნობასაც (ფორმა ${FORM_100.ka}) ჩვენთან აიღებ.`,
      en: `Train for the yard and the city routes with an instructor. You can get your health certificate (form ${FORM_100.en}) from us too.`,
      ru: `С инструктором отработаешь площадку и городские маршруты. Медсправку (форма ${FORM_100.ru}) тоже можно получить у нас.`,
    },
  },
};
