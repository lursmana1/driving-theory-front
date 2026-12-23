/** Days ahead shown unfolded: enough to see where the plan goes, short enough for a phone. */
export const PLAN_NEXT_DAYS = 5;

/** The road ahead in two blocks, the same for a plan of 3 or 60 days: the next days, and the rest (folded). */
export function planDayGroups<T>(ahead: readonly T[]): {
  next: T[];
  later: T[];
} {
  // A fold that hides a single row saves nothing.
  const split =
    ahead.length === PLAN_NEXT_DAYS + 1 ? ahead.length : PLAN_NEXT_DAYS;
  return { next: ahead.slice(0, split), later: ahead.slice(split) };
}

/** The road behind: the last finished day stays in reach for a review, the ones before it are folded. */
export function finishedDayGroups<T>(finished: readonly T[]): {
  earlier: T[];
  last: T[];
} {
  // Two days are both shown: a fold would hide a single row.
  const split = finished.length === 2 ? 0 : Math.max(finished.length - 1, 0);
  return { earlier: finished.slice(0, split), last: finished.slice(split) };
}

/** Which days a fold holds ("16–28"), as they are numbered on the page. */
export function dayRange(days: readonly { index: number }[]): string {
  if (days.length === 0) return "";
  const first = days[0].index + 1;
  return `${first}–${first + days.length - 1}`;
}
