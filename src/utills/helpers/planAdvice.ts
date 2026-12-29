import type { PlanStep, SavedStudyPlan } from "@/lib/types/studyPlan";
import { dayMistakes } from "./studyPlanProgress";

/** One wrong answer can be a slip; from two on the topic is worth repeating. */
const WEAK_TOPIC_MIN_MISTAKES = 2;

type WrongTicket = { id: number | string; subject: number };
type LessonStep = Pick<PlanStep, "kind" | "lessonId"> & {
  questionIds: readonly number[];
};

/**
 * After a failed day exam: today's topic with the most mistakes and the lesson
 * of it to repeat (the part that taught most of the missed tickets). Null when
 * no topic of today stands out: the mistakes are spread out or from earlier days.
 */
export function weakLesson(
  wrong: readonly WrongTicket[],
  steps: readonly LessonStep[],
  subjectOf: (lessonId: string) => number | undefined,
): { subjectId: number; mistakes: number; stepIndex: number } | null {
  const wrongIds = new Set(wrong.map((ticket) => Number(ticket.id)));
  const lessons = steps.flatMap((step, stepIndex) => {
    const subjectId = step.lessonId ? subjectOf(step.lessonId) : undefined;
    if (step.kind !== "learn" || subjectId === undefined) return [];
    return [
      {
        subjectId,
        stepIndex,
        mistakes: wrong.filter((ticket) => ticket.subject === subjectId).length,
        taught: step.questionIds.filter((id) => wrongIds.has(id)).length,
      },
    ];
  });
  const [weakest] = lessons.sort(
    (a, b) => b.mistakes - a.mistakes || b.taught - a.taught,
  );
  if (!weakest || weakest.mistakes < WEAK_TOPIC_MIN_MISTAKES) return null;
  const { subjectId, mistakes, stepIndex } = weakest;
  return { subjectId, mistakes, stepIndex };
}

/** What to do after a graded day exam. */
export type DayTestAction = "toDay" | "review" | "fix" | "lesson" | "retry";

type GradedDayTest = {
  passed: boolean;
  /** So many mistakes that the lessons come before another try. */
  tooMany: boolean;
  hasWeakTopic: boolean;
  /** Wrong answers to look through; a question left open has nothing to show. */
  hasReview: boolean;
};

/** The advised one first, never more than three: a failed try starts with the lessons or the mistakes. */
export function dayTestActions({
  passed,
  tooMany,
  hasWeakTopic,
  hasReview,
}: GradedDayTest): DayTestAction[] {
  if (passed) return hasReview ? ["toDay", "review"] : ["toDay"];
  if (tooMany) return ["lesson", "fix", "retry"];
  return hasWeakTopic ? ["fix", "lesson", "retry"] : ["fix", "retry"];
}

/** The latest day before `dayIndex` with mistakes still to fix: a warm-up for someone who was away. */
export function lastOpenMistakes(
  saved: SavedStudyPlan,
  dayIndex: number,
): { dayIndex: number; count: number } | null {
  for (let day = dayIndex - 1; day >= 0; day--) {
    const count = dayMistakes(saved, day).length;
    if (count > 0) return { dayIndex: day, count };
  }
  return null;
}
