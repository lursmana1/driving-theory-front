import type { AppLocale } from "@/CONSTS/subjects";

/**
 * Ad slots and who is shown in them. A deal is one entry in `SPONSORS` (no backend).
 * Slots, prices and the rules: `plans/advertising.md`. Ads never go inside an exam, a day test, a lesson,
 * the mistake review or /practice, and never above the fold on the landing page.
 */
export type AdSlotId =
  | "tickets"
  | "result"
  | "practical"
  | "plan"
  | "landing"
  | "signs"
  | "picker"
  | "blog";

/**
 * `card`: a partner card with a button. `strip`: one line with the brand and a link.
 * `banner`: a large partner block (the whole-site partner on the landing page).
 */
export type AdVariant = "card" | "strip" | "banner";

/** The label over each slot: a sponsored message is always marked. */
export type AdLabel = "ad" | "partner" | "supporter";

/** Logo icon until the advertiser sends a logo file (`LineIcon` names). */
export type AdLogo = "car" | "heartPulse";

export type Localized = Record<AppLocale, string>;

export type Sponsor = {
  /** Brand name as the advertiser writes it. */
  brand: string;
  logo: AdLogo;
  /** Where the advertiser works (cities), shown under the brand. */
  place: Localized;
  /** Public rating (e.g. Google Maps); sample values in the demo. */
  rating?: { value: number; reviews: number };
  title: Localized;
  text: Localized;
  /** Short selling points; only the banner shows them. */
  perks?: Localized[];
  /**
   * prava.ge promo code: the student gets the discount, the advertiser counts the students it brought
   * (the per-student deal in `plans/money-plan.md`).
   */
  promo?: { code: string; discount: string };
  cta: Localized;
  href: string;
  /** Inclusive ISO dates (YYYY-MM-DD); outside them the slot renders nothing. */
  from?: string;
  to?: string;
  /** Made-up advertiser for the demo: adds a „სანიმუშო“ tag. */
  sample?: boolean;
};

export const AD_SLOT_VARIANT = {
  tickets: "card",
  result: "card",
  practical: "card",
  plan: "strip",
  landing: "banner",
  signs: "strip",
  picker: "card",
  blog: "card",
} satisfies Record<AdSlotId, AdVariant>;

export const AD_SLOT_LABEL = {
  tickets: "ad",
  result: "partner",
  practical: "ad",
  plan: "supporter",
  landing: "partner",
  signs: "supporter",
  picker: "ad",
  blog: "partner",
} satisfies Record<AdSlotId, AdLabel>;

/** In the tickets list: one card after every this many tickets, at most `max` per page. */
export const TICKETS_AD_EVERY = 4;
export const TICKETS_AD_MAX = 2;

const BOOK: Localized = {
  ka: "ჩაეწერე",
  en: "Book a lesson",
  ru: "Записаться",
};

/** Demo advertisers: invented names, so no real school or clinic is shown as a partner. */
const SAMPLE_SCHOOL = {
  brand: "ავტოსკოლა „მაგალითი“",
  logo: "car",
  place: {
    ka: "თბილისი · რუსთავი",
    en: "Tbilisi · Rustavi",
    ru: "Тбилиси · Рустави",
  },
  rating: { value: 4.9, reviews: 128 },
  promo: { code: "PRAVA10", discount: "−10 %" },
  cta: BOOK,
  href: "#",
  sample: true,
} as const satisfies Partial<Sponsor>;

const SAMPLE_CLINIC = {
  brand: "კლინიკა „მაგალითი“",
  logo: "heartPulse",
  place: { ka: "თბილისი", en: "Tbilisi", ru: "Тбилиси" },
  rating: { value: 4.8, reviews: 64 },
  promo: { code: "PRAVA10", discount: "−10 %" },
  cta: { ka: "ჩაეწერე", en: "Book a visit", ru: "Записаться" },
  href: "#",
  sample: true,
} as const satisfies Partial<Sponsor>;

export const SPONSORS: Partial<Record<AdSlotId, Sponsor>> = {
  tickets: {
    ...SAMPLE_SCHOOL,
    title: {
      ka: "თეორიას სწავლობ? მერე საჭესთან დაგვიჯექი",
      en: "Studying the theory? Next, get behind the wheel with us",
      ru: "Учишь теорию? Потом садись за руль с нами",
    },
    text: {
      ka: "პრაქტიკული გაკვეთილები მოედნისა და ქალაქის გამოცდისთვის, ავტომატიკაზე და მექანიკაზე.",
      en: "Practical lessons for the yard and city exams, automatic or manual.",
      ru: "Практические уроки к площадке и городу, на автомате или механике.",
    },
  },
  result: {
    ...SAMPLE_SCHOOL,
    title: {
      ka: "შემდეგი ნაბიჯი: პრაქტიკული გამოცდა",
      en: "Next step: the practical exam",
      ru: "Следующий шаг: практический экзамен",
    },
    text: {
      ka: "ინსტრუქტორთან ერთად მოემზადე მოედნისა და ქალაქის გამოცდისთვის.",
      en: "Get ready for the yard and city exams with an instructor.",
      ru: "Подготовься к площадке и городу с инструктором.",
    },
  },
  practical: {
    ...SAMPLE_SCHOOL,
    title: {
      ka: "მოედანი და ქალაქი ინსტრუქტორთან ერთად",
      en: "The yard and the city with an instructor",
      ru: "Площадка и город с инструктором",
    },
    text: {
      ka: "ივარჯიშე საგამოცდო ელემენტებზე და მარშრუტებზე, სანამ გამოცდაზე მიხვალ.",
      en: "Practise the exam elements and routes before your exam day.",
      ru: "Отработай элементы и маршруты экзамена заранее.",
    },
  },
  plan: {
    ...SAMPLE_CLINIC,
    title: {
      ka: "გამოცდამდე სამედიცინო ცნობა გჭირდება",
      en: "You need a medical certificate before the exam",
      ru: "Перед экзаменом нужна медицинская справка",
    },
    text: {
      ka: "მძღოლის ცნობა ერთ ვიზიტში.",
      en: "The driver's certificate in one visit.",
      ru: "Справка для водителя за один визит.",
    },
  },
  landing: {
    ...SAMPLE_SCHOOL,
    title: {
      ka: "თეორია აქ ისწავლე, საჭესთან ჩვენთან დაჯექი",
      en: "Learn the theory here, get behind the wheel with us",
      ru: "Теорию учи здесь, за руль садись с нами",
    },
    text: {
      ka: "prava.ge-ს მთავარი პარტნიორი პრაქტიკულ სწავლებაში.",
      en: "prava.ge's main partner for practical lessons.",
      ru: "Главный партнёр prava.ge по практическому вождению.",
    },
    perks: [
      {
        ka: "საკუთარი მოედანი, როგორც გამოცდაზე",
        en: "Our own yard, laid out like the exam",
        ru: "Своя площадка, как на экзамене",
      },
      {
        ka: "ვარჯიში საგამოცდო მარშრუტებზე",
        en: "Practice on the exam routes",
        ru: "Практика на экзаменационных маршрутах",
      },
      {
        ka: "ავტომატიკა და მექანიკა, მოქნილი გრაფიკი",
        en: "Automatic and manual, flexible hours",
        ru: "Автомат и механика, гибкий график",
      },
    ],
  },
  signs: {
    ...SAMPLE_SCHOOL,
    title: {
      ka: "ნიშნები ისწავლე, გზაზე კი ჩვენთან ივარჯიშე",
      en: "Learn the signs here, practise on the road with us",
      ru: "Знаки учи здесь, практику проходи с нами",
    },
    text: {
      ka: "პრაქტიკული გაკვეთილები ქალაქში.",
      en: "Practical lessons in the city.",
      ru: "Практические уроки в городе.",
    },
  },
  picker: {
    ...SAMPLE_CLINIC,
    title: {
      ka: "გამოცდაზე სამედიცინო ცნობით მიდიხარ",
      en: "You go to the exam with a medical certificate",
      ru: "На экзамен идут с медсправкой",
    },
    text: {
      ka: "მძღოლის ცნობა ერთ ვიზიტში, რიგის გარეშე.",
      en: "The driver's certificate in one visit, no queue.",
      ru: "Справка для водителя за один визит, без очереди.",
    },
  },
  blog: {
    ...SAMPLE_SCHOOL,
    title: {
      ka: "წაიკითხე, მერე კი პრაქტიკაში სცადე",
      en: "Read it, then try it in practice",
      ru: "Прочитал? Попробуй на практике",
    },
    text: {
      ka: "ინსტრუქტორი გაჩვენებს, როგორ მუშაობს ეს წესი გზაზე.",
      en: "An instructor shows you how this rule works on the road.",
      ru: "Инструктор покажет, как это правило работает на дороге.",
    },
  },
};
