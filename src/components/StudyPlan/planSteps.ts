import type { PlanStepKind } from "@/lib/types/studyPlan";

/** `StudyPlan.*` message key of each step kind. */
export const STEP_LABEL = {
  learn: "stepLearn",
  review: "stepReview",
  mix: "stepMix",
  test: "stepTest",
  exam: "stepExam",
  extra: "stepExtra",
} as const satisfies Record<PlanStepKind, string>;

/** What was just finished: a lesson, the day's mistakes, or another step. */
export type FinishedKind = "learn" | "mistakes" | "step";

/** `StudyPlan.*` message key of the "well done" title. */
export const FINISHED_TITLE = {
  learn: "flowLearnedTitle",
  mistakes: "flowMistakesTitle",
  step: "flowStepTitle",
} as const satisfies Record<FinishedKind, string>;
