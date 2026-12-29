import { describe, expect, it } from "vitest";
import { examVerdict } from "./examVerdict";

const RULES_B = { totalQuestions: 30, passScore: 25, maxMistakes: 5 };

describe("examVerdict", () => {
  it("passes with the allowed number of mistakes", () => {
    expect(examVerdict({ score: 25, mistake: 5 }, RULES_B)).toBe("passed");
  });

  it("fails on one mistake more", () => {
    expect(examVerdict({ score: 24, mistake: 6 }, RULES_B)).toBe(
      "tooManyMistakes",
    );
  });

  it("knows an exam that ran out of time from one with too many mistakes", () => {
    expect(examVerdict({ score: 18, mistake: 2 }, RULES_B)).toBe("timeOver");
  });

  it("passes when the time ran out after enough right answers", () => {
    expect(examVerdict({ score: 26, mistake: 1 }, RULES_B)).toBe("passed");
  });
});
