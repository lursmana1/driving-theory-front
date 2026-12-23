import { describe, expect, it } from "vitest";
import type { PlanDay } from "@/lib/types/studyPlan";
import { planTopics } from "./planTopics";
import { testPlan } from "./studyPlanTestUtils";

/** A learn day with one lesson step per `<subjectId>-<part>` id. */
const day = (index: number, ...ids: string[]): PlanDay => ({
  index,
  date: "2026-11-19",
  kind: "learn",
  lessons: ids.map((id) => {
    const [subjectId, part] = id.split("-").map(Number);
    return { id, subjectId, part, parts: 2, questionCount: 5, cardCount: 0 };
  }),
  newQuestions: 5 * ids.length,
  steps: ids.map((id) => ({ kind: "learn", lessonId: id, questionCount: 5 })),
  minutes: 10,
});

const days = [day(0, "1-1", "2-1"), day(1, "2-2")];
const ON = "2026-11-19";

describe("planTopics", () => {
  it("lists every topic once and none finished at the start", () => {
    expect(planTopics(testPlan(), days)).toEqual({
      all: [1, 2],
      finished: [],
    });
  });

  it("finishes a topic only when its lessons on every day are done", () => {
    const half = testPlan({ done: { "0": { "0": ON, "1": ON } } });
    expect(planTopics(half, days).finished).toEqual([1]);

    const full = testPlan({
      done: { "0": { "0": ON, "1": ON }, "1": { "0": ON } },
    });
    expect(planTopics(full, days).finished).toEqual([1, 2]);
  });

  it("counts the lessons of a day recorded as finished", () => {
    const plan = testPlan({ completed: { "0": ON } });
    expect(planTopics(plan, days).finished).toEqual([1]);
  });
});
