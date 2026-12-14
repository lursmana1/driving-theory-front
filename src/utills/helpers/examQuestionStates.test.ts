import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/types/exam";
import {
  examQuestionStates,
  markSkipped,
  nextOpenIndex,
  skippedAfter,
} from "./examQuestionStates";

/** Questions 1…n; the right answer is "1" unless the server withholds it. */
const questions = (count: number, correctAnswer = "1") =>
  Array.from(
    { length: count },
    (_, i) => ({ id: i + 1, correct_answer: correctAnswer }) as ExamQuestion,
  );

describe("examQuestionStates", () => {
  it("grades a guest run from the questions", () => {
    expect(
      examQuestionStates(questions(3), { "1": "1", "2": "3" }, {}),
    ).toEqual(["correct", "wrong", "open"]);
  });

  it("waits for the server when the right answer is withheld", () => {
    const answers = { "1": "2", "2": "2", "3": "2" };
    const verdicts = { "1": true, "2": false };
    expect(examQuestionStates(questions(3, ""), answers, verdicts)).toEqual([
      "correct",
      "wrong",
      "pending",
    ]);
  });
});

describe("markSkipped", () => {
  it("marks only the unanswered questions the user has left", () => {
    expect(
      markSkipped(["correct", "open", "wrong", "open"], [0, 1, 2]),
    ).toEqual(["correct", "skipped", "wrong", "open"]);
  });
});

describe("skippedAfter", () => {
  it("starts with the next skipped question, then wraps to the earlier ones", () => {
    expect(
      skippedAfter(["skipped", "open", "correct", "skipped", "skipped"], 2),
    ).toEqual([3, 4, 0]);
  });

  it("leaves out the question on screen", () => {
    expect(skippedAfter(["skipped", "correct"], 0)).toEqual([]);
  });
});

describe("nextOpenIndex", () => {
  it("goes to the next unanswered question, past the answered ones", () => {
    expect(nextOpenIndex(questions(4), { "2": "1" }, 0)).toBe(2);
  });

  it("comes back to a skipped question after the last one", () => {
    expect(nextOpenIndex(questions(4), { "1": "1", "3": "1" }, 3)).toBe(1);
  });

  it("never points at the question itself", () => {
    expect(nextOpenIndex(questions(2), { "1": "1" }, 1)).toBeNull();
  });
});
