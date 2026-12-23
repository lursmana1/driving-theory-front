import type { PlanDay, SavedStudyPlan } from "@/lib/types/studyPlan";
import { isStepComplete } from "./studyPlanProgress";

/** Distinct subject ids of a day, in teaching order (parts of one subject merge). */
export function daySubjects(day: Pick<PlanDay, "lessons">): number[] {
  return [...new Set(day.lessons.map((lesson) => lesson.subjectId))];
}

/**
 * The plan's topics (subject ids, in teaching order) and which of them are
 * finished: every lesson of the subject, on whatever day, is done. A day can
 * hold only part of a subject, so this is not the same as finished days.
 */
export function planTopics(
  saved: SavedStudyPlan,
  days: readonly PlanDay[],
): { all: number[]; finished: number[] } {
  const all = new Set<number>();
  const open = new Set<number>();
  for (const day of days) {
    for (const lesson of day.lessons) {
      all.add(lesson.subjectId);
      const stepIndex = day.steps.findIndex((s) => s.lessonId === lesson.id);
      const done =
        stepIndex >= 0 &&
        isStepComplete(saved, day.index, stepIndex, day.steps[stepIndex].kind);
      if (!done) open.add(lesson.subjectId);
    }
  }
  return { all: [...all], finished: [...all].filter((id) => !open.has(id)) };
}
