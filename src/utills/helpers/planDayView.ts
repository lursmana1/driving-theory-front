import { PLAN_STEP_PARAM } from "@/CONSTS/studyPlan";
import type { PlanDay, PlanStep, SavedStudyPlan } from "@/lib/types/studyPlan";
import {
  currentDayIndex,
  daysBehind,
  dayStatus,
  dayStepProgress,
  flowNextStep,
  isStepComplete,
  isStepRequired,
  opensByCatchUp,
  type DayStatus,
} from "./studyPlanProgress";

/** The app's plan screen shows one day of the plan: which one, and on what study day it is looked at. */
export type PlanDayView = {
  plan: SavedStudyPlan;
  days: PlanDay[];
  index: number;
  /** Study day `YYYY-MM-DD`. */
  today: string;
};

/** `planDone`: the last day of a finished plan. */
export type PlanDayState = DayStatus | "planDone";

/** The one thing the button under a day does. */
export type PlanDayAction =
  | { kind: "step"; step: number }
  /** A full exam; `step`: it counts as that step of the day. */
  | { kind: "exam"; step: number | null }
  | { kind: "mistakes" }
  /** Shows another day. */
  | { kind: "day"; day: number };

/** The day the plan opens on: the one to do now, or the last finished one while the next waits for its morning. */
export function homeDay({
  plan,
  days,
  today,
}: Omit<PlanDayView, "index">): number {
  const current = currentDayIndex(plan, days);
  if (current == null) return days.length - 1;
  const waits = dayStatus(plan, days, current, today) === "locked";
  return waits ? Math.max(0, current - 1) : current;
}

export function planDayState({
  plan,
  days,
  index,
  today,
}: PlanDayView): PlanDayState {
  const status = dayStatus(plan, days, index, today);
  const isLast = index === days.length - 1;
  return status === "done" && isLast && currentDayIndex(plan, days) == null
    ? "planDone"
    : status;
}

/**
 * The steps a day is made of, by index: the required ones, and the mistakes round while there is something in it. The
 * other optional steps come after the day. A day without required steps (the last one of a long plan) shows them all.
 */
export function dayWork(
  steps: readonly Pick<PlanStep, "kind">[],
  hasMistakes: boolean,
): number[] {
  const isReviewDay = !steps.some(({ kind }) => isStepRequired(kind));
  return steps.flatMap(({ kind }, i) => {
    if (kind === "review") return hasMistakes ? [i] : [];
    return isReviewDay || isStepRequired(kind) ? [i] : [];
  });
}

/** The day's first full exam that is still to do. */
export function openExamStep(plan: SavedStudyPlan, day: PlanDay) {
  const step = day.steps.findIndex(
    ({ kind }, i) =>
      kind === "exam" && !isStepComplete(plan, day.index, i, kind),
  );
  return step === -1 ? null : step;
}

export function planDayAction(
  view: PlanDayView,
  mistakesCount: number,
): PlanDayAction {
  const { plan, days, index, today } = view;
  const day = days[index];
  const home = homeDay(view);
  const exam: PlanDayAction = { kind: "exam", step: openExamStep(plan, day) };

  switch (dayStatus(plan, days, index, today)) {
    case "locked":
      return { kind: "day", day: home };
    case "open": {
      const step = flowNextStep(plan, index, day.steps, -1, mistakesCount > 0);
      return step == null ? exam : { kind: "step", step };
    }
    case "done":
      if (dayStatus(plan, days, index + 1, today) === "open") {
        return { kind: "day", day: index + 1 };
      }
      if (mistakesCount > 0) return { kind: "mistakes" };
      return index === home ? exam : { kind: "day", day: home };
  }
}

/** Back after missed days, and nothing done yet: greeted once, not on every step or when catching up. */
export function isBackAfterBreak({
  plan,
  days,
  index,
  today,
}: PlanDayView): boolean {
  return (
    index === currentDayIndex(plan, days) &&
    daysBehind(plan, days, today) > 0 &&
    dayStepProgress(plan, index, days[index].steps).done === 0 &&
    !opensByCatchUp(plan, days, index, today)
  );
}

/** A full exam of the plan's category; as a step of a day, it is marked done there when it ends. */
export function planExamHref(
  categoryId: number,
  day: number,
  step: number | null,
): string {
  const href = `/exam?category=${categoryId}`;
  return step == null ? href : `${href}&${PLAN_STEP_PARAM}=${day}.${step}`;
}
