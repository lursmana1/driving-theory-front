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
export type AdVariant = "card" | "strip" | "banner" | "row";

export type Localized = Record<AppLocale, string>;

export type Sponsor = {
  /** Brand name as the advertiser writes it; also the brand in the Umami ad events. */
  brand: string;
  /** Square logo file under /public; shown as a circle (the schools' logos are round emblems). */
  logo: string;
  /** Where the advertiser works (cities), shown under the brand. */
  place: Localized;
  /** Georgian mobile number as people write it („599 40 18 51“): shown on the call button, which dials it. */
  phone: string;
  /** WhatsApp number, written like `phone`; adds a „WhatsApp-ზე მიწერა“ button next to the call button. */
  whatsapp?: string;
  /** The advertiser's site (`https://…`). When set, the logo and name link to it with UTM tags (`sponsorSiteHref`). */
  website?: string;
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
 * Gori driving school „რბოლა“, general partner since 12-16 (`plans/driving-schools-sales-plan.md` log): Gori pages,
 * tickets, the study plan and the landing banner. One card everywhere; the ka title and text are the school's own
 * (sent 12-16), en / ru are our translations.
 */
const RBOLA: Sponsor = {
  brand: "ავტოსკოლა „რბოლა“",
  logo: "/images/sponsors/rbola.jpg",
  place: { ka: "გორი", en: "Gori", ru: "Гори" },
  phone: "599 40 18 51",
  whatsapp: "599 40 18 51",
  website: "https://avtoskolarbola.ge",
  title: {
    ka: "გორის ავტოსკოლა „რბოლა“ | RBOLA ACADEMY",
    en: "Gori driving school “Rbola” | RBOLA ACADEMY",
    ru: "Автошкола «Рбола» в Гори | RBOLA ACADEMY",
  },
  text: {
    ka: "ოფიციალური ავტოსკოლა გორში — თეორიული და პრაქტიკული სწავლება, გამოცდის იდენტური ავტომობილები, საკუთარი სასწავლო მოედანი და გამოცდილი ინსტრუქტორები. მოემზადე მართვის მოწმობის გამოცდისთვის პროფესიონალებთან!",
    en: "An official driving school in Gori: theory and driving lessons, cars identical to the exam ones, our own training yard and experienced instructors. Prepare for your driving licence exam with professionals!",
    ru: "Официальная автошкола в Гори: теория и практика вождения, автомобили как на экзамене, собственная учебная площадка и опытные инструкторы. Готовься к экзамену на права с профессионалами!",
  },
};

export const SPONSORS: Partial<Record<AdSlotId, Sponsor>> = {
  tickets: RBOLA,
  plan: RBOLA,
  landing: RBOLA,
};

/** The `city` slot: one school per exam city, on that city's route page and yard page. */
export const CITY_SPONSORS: Partial<Record<string, Sponsor>> = {
  gori: RBOLA,
};
