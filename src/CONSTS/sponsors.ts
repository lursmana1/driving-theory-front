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

export type Localized = Record<AppLocale, string>;

export type Sponsor = {
  /** Brand name as the advertiser writes it. */
  brand: string;
  /** One or two letters for the logo tile until a real logo file exists. */
  mark: string;
  title: Localized;
  text: Localized;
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

/** Demo advertisers: invented names, so no real school or clinic is shown as a partner. */
const SAMPLE_SCHOOL = {
  brand: "ავტოსკოლა „მაგალითი“",
  mark: "მ",
  href: "#",
  sample: true,
} as const;

const SAMPLE_CLINIC = {
  brand: "კლინიკა „მაგალითი“",
  mark: "კ",
  href: "#",
  sample: true,
} as const;

export const SPONSORS: Partial<Record<AdSlotId, Sponsor>> = {
  tickets: {
    ...SAMPLE_SCHOOL,
    title: {
      ka: "თეორიას სწავლობ? მერე საჭესთან დაგვიჯექი",
      en: "Studying the theory? Next, get behind the wheel with us",
      ru: "Учишь теорию? Потом садись за руль с нами",
    },
    text: {
      ka: "პრაქტიკული გაკვეთილები მოედნისა და ქალაქის გამოცდისთვის. prava.ge-ს კოდით 10 % ფასდაკლება.",
      en: "Practical lessons for the yard and city exams. 10 % off with the prava.ge code.",
      ru: "Практические уроки к площадке и городу. Скидка 10 % по коду prava.ge.",
    },
    cta: { ka: "ჩაეწერე", en: "Book a lesson", ru: "Записаться" },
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
    cta: { ka: "ჩაეწერე", en: "Book a lesson", ru: "Записаться" },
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
    cta: { ka: "ჩაეწერე", en: "Book a lesson", ru: "Записаться" },
  },
  plan: {
    ...SAMPLE_CLINIC,
    title: {
      ka: "გამოცდამდე სამედიცინო ცნობა გჭირდება",
      en: "You need a medical certificate before the exam",
      ru: "Перед экзаменом нужна медицинская справка",
    },
    text: {
      ka: "მძღოლის სამედიცინო ცნობა ერთ ვიზიტში.",
      en: "The driver's medical certificate in one visit.",
      ru: "Медсправка для водителя за один визит.",
    },
    cta: { ka: "ჩაეწერე", en: "Book a visit", ru: "Записаться" },
  },
  landing: {
    ...SAMPLE_SCHOOL,
    title: {
      ka: "prava.ge-ს მთავარი პარტნიორი",
      en: "prava.ge main partner",
      ru: "Главный партнёр prava.ge",
    },
    text: {
      ka: "პრაქტიკული გაკვეთილები თეორიის შემდეგ.",
      en: "Practical lessons after the theory.",
      ru: "Практические уроки после теории.",
    },
    cta: { ka: "გაიგე მეტი", en: "Learn more", ru: "Подробнее" },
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
    cta: { ka: "ჩაეწერე", en: "Book a lesson", ru: "Записаться" },
  },
  picker: {
    ...SAMPLE_CLINIC,
    title: {
      ka: "გამოცდაზე სამედიცინო ცნობით მიდიხარ",
      en: "You go to the exam with a medical certificate",
      ru: "На экзамен идут с медсправкой",
    },
    text: {
      ka: "მძღოლის ცნობა ერთ ვიზიტში, რიგის გარეშე. prava.ge-ს კოდით 10 % ფასდაკლება.",
      en: "The driver's certificate in one visit, no queue. 10 % off with the prava.ge code.",
      ru: "Справка для водителя за один визит, без очереди. Скидка 10 % по коду prava.ge.",
    },
    cta: { ka: "ჩაეწერე", en: "Book a visit", ru: "Записаться" },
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
    cta: { ka: "ჩაეწერე", en: "Book a lesson", ru: "Записаться" },
  },
};
