// useExamProgress.ts
import { useMemo } from "react";
import type { ExamQuestion } from "@/lib/types/exam";
import {
  examQuestionStates,
  type ExamQuestionState,
} from "@/utills/helpers/examQuestionStates";

/**
 * Each question's state and the running score. A `pending` answer (no verdict
 * yet) counts as answered but not yet scored.
 */
export function useExamProgress(
  examQuestions: ExamQuestion[],
  answersById: Record<string, string>,
  correctById: Record<string, boolean>,
) {
  return useMemo(() => {
    const states = examQuestionStates(examQuestions, answersById, correctById);
    const count = (state: ExamQuestionState) =>
      states.filter((s) => s === state).length;

    return {
      states,
      score: count("correct"),
      mistake: count("wrong"),
      totalAnswered: states.length - count("open"),
    };
  }, [examQuestions, answersById, correctById]);
}
