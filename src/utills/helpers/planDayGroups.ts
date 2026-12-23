/** Days shown unfolded: a week from the first unfinished day. */
export const PLAN_NEXT_DAYS = 7;

export type PlanDayGroups<T> = { finished: T[]; next: T[]; later: T[] };

/**
 * The day list's three blocks, the same for a plan of 3 or 60 days: what is
 * behind, the next days, and the rest. Today is always the first row of `next`.
 */
export function planDayGroups<T>(
  days: readonly T[],
  isFinished: (day: T) => boolean,
): PlanDayGroups<T> {
  const first = days.findIndex((day) => !isFinished(day));
  const from = first === -1 ? days.length : first;
  return {
    finished: days.slice(0, from),
    next: days.slice(from, from + PLAN_NEXT_DAYS),
    later: days.slice(from + PLAN_NEXT_DAYS),
  };
}
