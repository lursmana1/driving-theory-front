import { describe, expect, it } from "vitest";
import { answerState } from "./answerState";

describe("answerState", () => {
  it("is idle until something is picked", () => {
    expect(
      answerState({ answerKey: "1", picked: null, correctAnswer: "1" }),
    ).toBe("idle");
  });

  it("shows the right answer next to a wrong pick", () => {
    const row = (answerKey: string) =>
      answerState({ answerKey, picked: "2", correctAnswer: "1" });
    expect([row("1"), row("2"), row("3")]).toEqual([
      "correct",
      "wrong",
      "muted",
    ]);
  });

  it("waits for the server when the right answer is withheld", () => {
    const pick = (pickedIsCorrect: boolean | null) =>
      answerState({ answerKey: "2", picked: "2", pickedIsCorrect });
    expect([pick(null), pick(true), pick(false)]).toEqual([
      "pending",
      "correct",
      "wrong",
    ]);
    expect(answerState({ answerKey: "1", picked: "2" })).toBe("muted");
  });
});
