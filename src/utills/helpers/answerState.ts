export type AnswerState = "idle" | "pending" | "correct" | "wrong" | "muted";

type AnswerStateArgs = {
  answerKey: string;
  /** The picked answer's key; empty until the user answers. */
  picked: string | null;
  /** May be withheld by the server during an exam. */
  correctAnswer?: string;
  /** The server's verdict on the pick, used while `correctAnswer` is withheld. */
  pickedIsCorrect?: boolean | null;
};

/** How one answer row looks, before and after the question is answered. */
export function answerState({
  answerKey,
  picked,
  correctAnswer,
  pickedIsCorrect,
}: AnswerStateArgs): AnswerState {
  if (!picked) return "idle";
  const isPicked = answerKey === picked;

  if (correctAnswer) {
    if (answerKey === correctAnswer) return "correct";
    return isPicked ? "wrong" : "muted";
  }

  if (!isPicked) return "muted";
  if (pickedIsCorrect == null) return "pending";
  return pickedIsCorrect ? "correct" : "wrong";
}
