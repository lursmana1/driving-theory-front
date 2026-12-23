import type { SavedStudyPlan } from "@/lib/types/studyPlan";
import { addPlanDays } from "./studyDays";

/** Study days on which the plan was worked on: any step marked done, or a day finished. */
function activeDays(saved: SavedStudyPlan): Set<string> {
  const days = new Set<string>();
  for (const steps of Object.values(saved.done)) {
    for (const day of Object.values(steps)) days.add(day);
  }
  for (const day of Object.values(saved.completed ?? {})) days.add(day);
  return days;
}

/**
 * Study days in a row with plan work, counted back from `today`. A streak is
 * still alive while today is empty (the day is not over), so it ends only
 * after a whole study day without work. Lives in the saved plan, so guests
 * have it too (the header flame needs an account).
 */
export function planStreak(saved: SavedStudyPlan, today: string): number {
  const days = activeDays(saved);
  let day = days.has(today) ? today : addPlanDays(today, -1);
  let count = 0;
  while (days.has(day)) {
    count++;
    day = addPlanDays(day, -1);
  }
  return count;
}
