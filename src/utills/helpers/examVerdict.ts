import type { CategoryExamRules } from "@/CONSTS/categories";

/** `timeOver`: the time ran out before enough right answers, without too many mistakes. */
export type ExamVerdict = "passed" | "tooManyMistakes" | "timeOver";

/** How an ended exam went. */
export function examVerdict(
  { score, mistake }: { score: number; mistake: number },
  { passScore, maxMistakes }: CategoryExamRules,
): ExamVerdict {
  if (mistake > maxMistakes) return "tooManyMistakes";
  return score >= passScore ? "passed" : "timeOver";
}
