import { describe, expect, it } from "vitest";
import { planTodayRow } from "./planTodayRow";
import type { PlanToday } from "./studyPlanProgress";

/** The message key with its values, so a test reads which text was chosen. */
const t = ((key: string, values?: Record<string, number>) =>
  values ? `${key} ${JSON.stringify(values)}` : key) as unknown as Parameters<
  typeof planTodayRow
>[1];

const today = (over: Partial<PlanToday> = {}): PlanToday => ({
  categoryId: 1,
  dayCount: 28,
  dayIndex: 2,
  status: "open",
  daysDone: 2,
  stepsDone: 0,
  stepsTotal: 4,
  behind: 0,
  ...over,
});

describe("planTodayRow", () => {
  it("is nothing without a plan or after its last day", () => {
    expect(planTodayRow(null, t)).toBeNull();
    expect(
      planTodayRow(today({ dayIndex: null, status: "finished" }), t),
    ).toBeNull();
  });

  it("opens today's day, and says continue once a step is done", () => {
    expect(planTodayRow(today(), t)).toMatchObject({
      tone: "todo",
      title: 'planTodayTitle {"n":3,"total":28}',
      cta: "planStart",
      href: "/plan/day/2",
    });
    expect(planTodayRow(today({ stepsDone: 1 }), t)?.cta).toBe("planContinue");
  });

  it("leads to the plan, not to a day, when behind or done for today", () => {
    expect(planTodayRow(today({ behind: 2 }), t)).toMatchObject({
      tone: "todo",
      href: "/plan",
    });
    expect(planTodayRow(today({ status: "doneToday" }), t)).toMatchObject({
      tone: "done",
      href: "/plan",
    });
  });
});
