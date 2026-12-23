import { describe, expect, it } from "vitest";
import { planStreak } from "./planStreak";
import { testPlan } from "./studyPlanTestUtils";

const worked = (...days: string[]) =>
  testPlan({
    done: Object.fromEntries(days.map((on, i) => [String(i), { "0": on }])),
  });

describe("planStreak", () => {
  it("is 0 for a plan with no work", () => {
    expect(planStreak(worked(), "2026-12-22")).toBe(0);
  });

  it("counts consecutive study days up to today", () => {
    const plan = worked("2026-12-20", "2026-12-21", "2026-12-22");
    expect(planStreak(plan, "2026-12-22")).toBe(3);
  });

  it("stays alive while today has no work yet", () => {
    const plan = worked("2026-12-20", "2026-12-21");
    expect(planStreak(plan, "2026-12-22")).toBe(2);
  });

  it("ends after a whole day without work", () => {
    const plan = worked("2026-12-19", "2026-12-20");
    expect(planStreak(plan, "2026-12-22")).toBe(0);
  });

  it("counts a day once, however many steps were done", () => {
    const plan = testPlan({
      done: { "0": { "0": "2026-12-21", "1": "2026-12-21" } },
    });
    expect(planStreak(plan, "2026-12-21")).toBe(1);
  });

  it("also counts days recorded as finished", () => {
    const plan = testPlan({ completed: { "0": "2026-12-21" } });
    expect(planStreak(plan, "2026-12-21")).toBe(1);
  });
});
