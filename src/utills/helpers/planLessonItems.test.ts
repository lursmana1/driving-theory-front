import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/types/exam";
import type { LessonCard } from "@/lib/types/studyPlan";
import { lessonMarks, planLessonItems } from "./planLessonItems";

const question = (id: number) => ({ id }) as unknown as ExamQuestion;
const card = (id: string, questionIds: number[]) =>
  ({ id, questionIds }) as unknown as LessonCard;

/** „card a“, „1“, „rest“: the order in one line. */
const order = (cards: LessonCard[], questions: ExamQuestion[]) =>
  planLessonItems(cards, questions).map((item) => {
    if (item.kind === "card") return `card ${item.card.id}`;
    return item.kind === "question" ? String(item.question.id) : "rest";
  });

describe("planLessonItems", () => {
  it("asks each card's tickets right after it", () => {
    expect(
      order([card("a", [1, 2]), card("b", [3])], [1, 2, 3].map(question)),
    ).toEqual(["card a", "1", "2", "card b", "3"]);
  });

  it("asks a ticket of two cards once", () => {
    expect(
      order([card("a", [1]), card("b", [1, 2])], [1, 2].map(question)),
    ).toEqual(["card a", "1", "card b", "2"]);
  });

  it("puts tickets with no card at the end, after a divider", () => {
    expect(order([card("a", [1])], [5, 1, 6].map(question))).toEqual([
      "card a",
      "1",
      "rest",
      "5",
      "6",
    ]);
  });

  it("skips a card's ticket that is not part of the lesson", () => {
    expect(order([card("a", [1, 9])], [question(1)])).toEqual(["card a", "1"]);
  });
});

describe("lessonMarks", () => {
  it("has a mark per card, green once its tickets are behind", () => {
    const items = planLessonItems(
      [card("a", [1, 2]), card("b", [3])],
      [1, 2, 3].map(question),
    );
    expect(lessonMarks(items, 2, {})).toEqual({
      states: ["open", "open"],
      current: 0,
    });
    expect(lessonMarks(items, 4, {})).toEqual({
      states: ["correct", "open"],
      current: 1,
    });
  });

  it("has a mark per ticket in a round without cards", () => {
    const items = [1, 2].map((id) => ({
      kind: "question" as const,
      question: { id, correct_answer: "1" } as unknown as ExamQuestion,
    }));
    expect(lessonMarks(items, 1, { "1": "2" })).toEqual({
      states: ["wrong", "open"],
      current: 1,
    });
  });
});
