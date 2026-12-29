import { describe, expect, it } from "vitest";
import { dayTestActions, lastOpenMistakes, weakLesson } from "./planAdvice";
import { testPlan } from "./studyPlanTestUtils";

const subjects: Record<string, number> = { "3-1": 3, "4-1": 4, "3-2": 3 };
const subjectOf = (id: string) => subjects[id];
const steps = [
  { kind: "learn", lessonId: "3-1", questionIds: [1, 2] },
  { kind: "learn", lessonId: "4-1", questionIds: [3, 4] },
  { kind: "learn", lessonId: "3-2", questionIds: [5, 6] },
  { kind: "test", questionIds: [1, 3, 5] },
] as const;

describe("weakLesson", () => {
  it("picks the topic with the most mistakes and the part that taught them", () => {
    const wrong = [
      { id: 5, subject: 3 },
      { id: "6", subject: 3 },
      { id: 3, subject: 4 },
    ];
    expect(weakLesson(wrong, steps, subjectOf)).toEqual({
      subjectId: 3,
      mistakes: 2,
      stepIndex: 2,
    });
  });

  it("counts carried tickets of the topic, not only today's", () => {
    const wrong = [
      { id: 90, subject: 4 },
      { id: 91, subject: 4 },
    ];
    expect(weakLesson(wrong, steps, subjectOf)?.stepIndex).toBe(1);
  });

  it("says nothing when no topic of today stands out", () => {
    expect(weakLesson([{ id: 1, subject: 3 }], steps, subjectOf)).toBeNull();
    const older = [
      { id: 90, subject: 9 },
      { id: 91, subject: 9 },
    ];
    expect(weakLesson(older, steps, subjectOf)).toBeNull();
    expect(weakLesson([], [], subjectOf)).toBeNull();
  });
});

describe("lastOpenMistakes", () => {
  const plan = { ...testPlan(), mistakes: { "0": [1], "2": [5, 6], "4": [9] } };

  it("finds the latest earlier day with open mistakes", () => {
    expect(lastOpenMistakes(plan, 4)).toEqual({ dayIndex: 2, count: 2 });
    expect(lastOpenMistakes(plan, 2)).toEqual({ dayIndex: 0, count: 1 });
  });

  it("is null when there are none", () => {
    expect(lastOpenMistakes(plan, 0)).toBeNull();
    expect(lastOpenMistakes(testPlan(), 5)).toBeNull();
  });
});

describe("dayTestActions", () => {
  const graded = {
    passed: false,
    tooMany: false,
    hasWeakTopic: false,
    hasReview: true,
  };

  it("leads a passed exam back to the day", () => {
    expect(dayTestActions({ ...graded, passed: true })).toEqual([
      "toDay",
      "review",
    ]);
    expect(
      dayTestActions({ ...graded, passed: true, hasReview: false }),
    ).toEqual(["toDay"]);
  });

  it("starts a failed exam with its mistakes", () => {
    expect(dayTestActions(graded)).toEqual(["fix", "retry"]);
    expect(dayTestActions({ ...graded, hasWeakTopic: true })).toEqual([
      "fix",
      "lesson",
      "retry",
    ]);
  });

  it("starts with the lessons when most answers were wrong", () => {
    expect(dayTestActions({ ...graded, tooMany: true })[0]).toBe("lesson");
  });
});
