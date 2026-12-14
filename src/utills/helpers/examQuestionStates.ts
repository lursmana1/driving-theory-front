import type { ExamQuestion } from "@/lib/types/exam";

/** `pending`: answered, the server's verdict is still on its way. */
export type ExamQuestionState = "open" | "pending" | "correct" | "wrong";

/** What a question's number shows. `skipped`: opened, then left without an answer. */
export type QuestionNumberState = ExamQuestionState | "skipped";

/**
 * State of every question in a running exam. Live exam questions omit `correct_answer`, so a
 * graded attempt reads the server verdicts in `correctById`; guest runs are graded locally.
 */
export function examQuestionStates(
  questions: ExamQuestion[],
  answersById: Record<string, string>,
  correctById: Record<string, boolean>,
): ExamQuestionState[] {
  return questions.map((question) => {
    const id = String(question.id);
    const picked = answersById[id];
    if (!picked) return "open";
    if (id in correctById) return correctById[id] ? "correct" : "wrong";
    if (!question.correct_answer) return "pending";
    return picked === question.correct_answer ? "correct" : "wrong";
  });
}

/** Turns the open questions the user has already left (`leftIndexes`) into skipped ones. */
export function markSkipped(
  states: ExamQuestionState[],
  leftIndexes: readonly number[],
): QuestionNumberState[] {
  return states.map((state, index) =>
    state === "open" && leftIndexes.includes(index) ? "skipped" : state,
  );
}

/** Skipped questions other than the one on screen, in the order to go back to them. */
export function skippedAfter(
  states: QuestionNumberState[],
  current: number,
): number[] {
  return states
    .map((_, step) => (current + step) % states.length)
    .filter((index) => index !== current && states[index] === "skipped");
}

/** The next unanswered question after `from`, then the skipped ones before it; null when there is none. */
export function nextOpenIndex(
  questions: ExamQuestion[],
  answersById: Record<string, string>,
  from: number,
): number | null {
  for (let step = 1; step < questions.length; step++) {
    const index = (from + step) % questions.length;
    if (!answersById[String(questions[index].id)]) return index;
  }
  return null;
}
