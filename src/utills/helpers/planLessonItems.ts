import type { ExamQuestion } from "@/lib/types/exam";
import type { LessonCard } from "@/lib/types/studyPlan";
import {
  examQuestionStates,
  type ExamQuestionState,
} from "./examQuestionStates";

export type PlanLessonItem =
  | { kind: "card"; card: LessonCard; cardNumber: number }
  | { kind: "withoutCard" }
  | { kind: "question"; question: ExamQuestion };

/** A lesson in teaching order: card → its tickets → next card → … → the lesson's tickets with no card. */
export function planLessonItems(
  cards: LessonCard[],
  questions: ExamQuestion[],
): PlanLessonItem[] {
  const byId = new Map(questions.map((q) => [Number(q.id), q]));
  const taught = new Set<number>();
  const ticketsOf = (ids: number[]): PlanLessonItem[] =>
    ids.flatMap((id) => {
      const question = byId.get(id);
      if (!question || taught.has(id)) return [];
      taught.add(id);
      return [{ kind: "question" as const, question }];
    });
  const items: PlanLessonItem[] = cards.flatMap((card, i) => [
    { kind: "card" as const, card, cardNumber: i + 1 },
    ...ticketsOf(card.questionIds),
  ]);
  const rest = ticketsOf(questions.map((q) => Number(q.id)));
  if (rest.length) items.push({ kind: "withoutCard" }, ...rest);
  return items;
}

/**
 * How far a lesson is, as marks: one per card (its tickets belong to it), or one per ticket in the colour of its answer
 * in a round without cards.
 */
export function lessonMarks(
  items: readonly PlanLessonItem[],
  position: number,
  answers: Record<string, string>,
): { states: ExamQuestionState[]; current: number } {
  const parts = items.flatMap((item, i) => (item.kind === "question" ? [] : i));
  if (parts.length === 0) {
    const questions = items.flatMap((item) =>
      item.kind === "question" ? item.question : [],
    );
    return {
      states: examQuestionStates(questions, answers, {}),
      current: position,
    };
  }
  const current = parts.filter((start) => start <= position).length - 1;
  return {
    states: parts.map((_, i) => (i < current ? "correct" : "open")),
    current,
  };
}
