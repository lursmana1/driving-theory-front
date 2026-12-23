/**
 * Anonymous study-plan events for Umami (loaded in production only, see
 * `app/layout.tsx`). No account id, no question ids: counts and funnels only,
 * for guests and signed-in users alike. Never throws.
 */
type UmamiData = Record<string, string | number | boolean>;

declare global {
  interface Window {
    umami?: { track: (event: string, data?: UmamiData) => void };
  }
}

export type PlanEvent =
  | "plan_start"
  | "plan_reset"
  | "plan_step_done"
  /** Left an open step before its end: day, step, item reached (`at` of `of`). */
  | "plan_step_left"
  | "plan_day_test"
  | "plan_day_done"
  | "plan_guest_moved"
  | "plan_progress_recovered"
  /** Behind the plan's dates, the user moved the remaining days later. */
  | "plan_moved"
  /** Unfinished days that started fresh because their content changed. */
  | "plan_day_reset"
  /** Took the calendar reminder for the next day (`day`: the day it is for). */
  | "plan_calendar";

export function trackPlanEvent(event: PlanEvent, data?: UmamiData) {
  try {
    window.umami?.track(event, data);
  } catch {
    // Analytics must never break the plan.
  }
}
