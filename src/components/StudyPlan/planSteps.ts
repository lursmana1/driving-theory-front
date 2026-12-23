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
