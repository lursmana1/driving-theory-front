/*
 * Driving-licence guide class recipes. Design tokens only (globals.css); no raw palette, hex or arbitrary sizes.
 */

/** One block of the guide: a card with its own h2. */
export const guideCardClass =
  "rounded-card border border-line bg-surface p-5 sm:p-6";

/** The block that leads to the next page (registration): the same card with an accent border. */
export const guideHighlightCardClass =
  "rounded-card border border-accent bg-surface p-5 sm:p-6";

export const guideHeadingClass =
  "font-georgian text-lg font-bold text-fg sm:text-xl";

export const guideTextClass = "text-sm leading-7 text-fg-muted sm:text-body";

/** Bulleted list inside a card. */
export const guideListClass = `mt-3 flex list-disc flex-col gap-2 pl-5 ${guideTextClass}`;

/** Main action (the agency's booking pages, the registration guide): filled, ≥ 44 px tall. */
export const guideButtonClass =
  "inline-flex min-h-11 items-center justify-center rounded-control bg-accent px-4 py-2 text-sm font-semibold text-on-accent hover:bg-accent-strong";

/** Secondary link under a step: outlined chip, ≥ 44 px tall. */
export const guideLinkChipClass =
  "inline-flex min-h-11 items-center rounded-control border border-line bg-surface-muted px-3 py-2 text-sm font-semibold text-fg hover:border-accent";

/** A one-line link from another page (yard exam, city exam) into the guide; plain HTML, so search engines follow it. */
export const guideInlineLinkClass =
  "hit-area inline-flex min-h-11 items-center self-start text-sm font-semibold text-accent hover:underline sm:text-body";
