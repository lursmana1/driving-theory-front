import { DEFAULT_CATEGORY_ID } from "@/CONSTS/categories";

/*
 * Landing class recipes. Every value is a design token from globals.css
 * (colors / radius / type / shadow / aspect); no raw palette, hex or arbitrary sizes.
 * Raw hex mirror for antd / SVG / OG images: src/styles/tokens.ts.
 */

export const LANDING = {
  /* layout */
  /** <main> wrapper */
  page: "landing-paper min-h-screen font-georgian text-fg antialiased",
  /** every content section after the hero */
  section: "border-t border-line py-12 md:py-16",
  /** heading on the left, content on the right (desktop) */
  sideBySide: "grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-16",
  /** whole-site partner banner, its own band below the first screen (never above the fold) */
  adSlot: "section py-10 md:py-14",

  /* actions */
  /** filled brand button; callers add height / text size */
  ctaPrimary:
    "inline-flex items-center justify-center rounded-control bg-accent px-6 text-base font-semibold text-on-accent transition-colors hover:bg-accent-strong",
  heroPrimaryCta:
    "inline-flex h-13 items-center justify-center whitespace-nowrap rounded-control bg-accent px-6 text-base font-semibold text-on-accent transition-colors hover:bg-accent-strong",
  heroSecondaryCta:
    "inline-flex h-13 items-center justify-center rounded-control border border-line-strong bg-surface px-6 text-base font-semibold text-fg transition-colors hover:bg-surface-sunken",
  /** inline text link; 44px tall tap area */
  textLink:
    "inline-flex min-h-11 w-fit items-center text-sm font-semibold text-accent transition-colors hover:text-accent-strong",
  footerLogoMark:
    "flex h-10 w-10 items-center justify-center rounded-full border border-fg text-sm font-bold text-fg",

  /* type */
  /** h1 — hero */
  headingHero:
    "font-georgian font-extrabold tracking-display text-fg text-4xl sm:text-5xl lg:text-6xl",
  /** h2 — section titles */
  headingSection:
    "font-georgian text-balance font-bold tracking-tight text-fg text-2xl sm:text-title lg:text-heading",
  headingCard: "font-georgian font-semibold text-fg text-lg md:text-xl",
  headingFooter: "font-georgian font-semibold text-fg text-base",
  body: "text-body leading-7 text-fg-muted",
} as const;

/** Category order in the landing rules table (most common first). */
export const LANDING_RULES_ORDER = [1, 2, 0, 3, 5, 4, 6, 7, 8, 9];

export type LandingFeature = {
  key: string;
  href: string;
  /** Works only when signed in */
  account?: boolean;
};

/** "What is on the site", one row each; copy is `Home.<key>Title` / `Home.<key>Text`. */
export const LANDING_FEATURES: LandingFeature[] = [
  { key: "featPlan", href: "/plan" },
  { key: "featTickets", href: `/tickets/${DEFAULT_CATEGORY_ID}` },
  { key: "featExam", href: "/subjectpicker" },
  { key: "featTrainer", href: "/practice", account: true },
  { key: "featReadiness", href: "/profile", account: true },
];

/** Signs on the landing's wall of signs (slugs), five to a row: every shape and colour. */
export const LANDING_SIGNS = [
  "2-1",
  "1-1",
  "3-1",
  "4-3",
  "5-19-1",
  "2-4",
  "3-20",
  "1-33",
  "4-1-4",
  "5-20",
  "1-11",
  "3-24",
  "4-5",
  "3-4",
  "2-2",
] as const;

/** FAQ order; copy is `Home.<key>Q` / `Home.<key>A`. */
export const LANDING_FAQ = [
  "faqMistakes",
  "faqAccount",
  "faqPlan",
  "faqNew3",
  "faqSchool",
  "faqAfter",
  "faqRoutes",
  "faqNew2",
  "faqNew4",
] as const;
