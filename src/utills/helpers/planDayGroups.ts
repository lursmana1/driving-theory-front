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
