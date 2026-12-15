/** Default items per page */
export const DEFAULT_PAGE_SIZE = 10;

/** Items per page for tickets (same as default) */
export const TICKETS_PAGE_SIZE = DEFAULT_PAGE_SIZE;

/** Items per page for profile exam history */
export const EXAM_HISTORY_PAGE_SIZE = DEFAULT_PAGE_SIZE;

/** Items per page for blogs */
export const BLOGS_PAGE_SIZE = 9;

/** URL search param key for page number */
export const PAGE_PARAM = "page";

/** Exam history table — date, category, score, duration, result */
export const EXAM_HISTORY_TABLE_GRID =
  "md:grid md:grid-cols-[minmax(9rem,22%)_minmax(2.5rem,10%)_minmax(5rem,16%)_minmax(6rem,18%)_minmax(8rem,34%)] md:items-center md:gap-x-6";

/** Pagination controls span score + duration + result columns in exam history footer */
export const EXAM_HISTORY_PAGINATION_COL_SPAN = "md:col-span-4";

/** Show all page numbers when total pages <= this */
export const VISIBLE_PAGES_THRESHOLD = 7;

/** Pages shown at start when current is near beginning */
export const START_EDGE_COUNT = 5;

/** Pages shown at end when current is near end */
export const END_EDGE_OFFSET = 3;

/** Pages on each side of current in middle */
export const PAGES_AROUND_CURRENT = 1;

/**
 * Pagination button styles (shared). 32 px on phones so 1–5 … 120 fits at 320 px;
 * an invisible `after:` layer makes the tap area 40 px tall.
 */
export const PAGINATION_STYLES = {
  navButton:
    "relative after:absolute after:inset-x-0 after:-inset-y-1 inline-flex h-8 w-8 sm:h-9 sm:w-9 cursor-pointer items-center justify-center rounded-control-sm border border-line bg-surface text-fg-muted transition hover:bg-surface-muted hover:text-fg disabled:pointer-events-none disabled:opacity-50",
  pageButtonBase:
    "relative after:absolute after:inset-x-0 after:-inset-y-1 h-8 min-w-8 px-1.5 sm:h-9 sm:min-w-9 sm:px-2 rounded-control-sm text-sm font-medium transition cursor-pointer",
  pageButtonActive: "bg-accent text-on-accent",
  pageButtonInactive:
    "border border-line bg-surface text-fg-muted hover:bg-surface-muted hover:text-fg",
} as const;
