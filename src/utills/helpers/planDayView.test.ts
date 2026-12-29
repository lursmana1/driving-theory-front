import { describe, expect, it } from "vitest";
import type {
  PlanDay,
  PlanStepKind,
  SavedStudyPlan,
} from "@/lib/types/studyPlan";
import {
  dayWork,
  homeDay,
  isBackAfterBreak,
  planDayAction,
  planDayState,
  planExamHref,
} from "./planDayView";
import { testPlan } from "./studyPlanTestUtils";

const kinds = (...list: PlanStepKind[]) => list.map((kind) => ({ kind }));
const planDay = (index: number, ...list: PlanStepKind[]) =>
  ({ index, steps: kinds(...list), lessons: [] }) as unknown as PlanDay;

/** Two days of lessons and a last day of mistakes and full exams. The plan starts on the 19th. */
const days = [
  planDay(0, "learn", "test"),
  planDay(1, "learn", "review", "test", "exam"),
  planDay(2, "review", "exam", "exam"),
];
const view = (saved: Partial<SavedStudyPlan>, today: string, index = 0) => ({
  plan: testPlan({ dayCount: 3, ...saved }),
  days,
  index,
  today,
});
const FIRST_DONE = { completed: { "0": "2026-11-19" } };
const TWO_DONE = { completed: { "0": "2026-11-19", "1": "2026-11-20" } };
const ALL_DONE = {
  completed: { "0": "2026-11-19", "1": "2026-11-20", "2": "2026-11-21" },
};

describe("homeDay", () => {
  it("is the day to do now", () => {
    expect(homeDay(view({}, "2026-11-19"))).toBe(0);
    expect(homeDay(view(FIRST_DONE, "2026-11-20"))).toBe(1);
  });

  it("stays on the finished day until the next one opens", () => {
    expect(homeDay(view(FIRST_DONE, "2026-11-19"))).toBe(0);
  });

  it("is the last day of a finished plan", () => {
    expect(homeDay(view(ALL_DONE, "2026-11-25"))).toBe(2);
  });
});

describe("planDayState", () => {
  it("says the plan is over only on its last day", () => {
    expect(planDayState(view(ALL_DONE, "2026-11-25", 2))).toBe("planDone");
    expect(planDayState(view(ALL_DONE, "2026-11-25", 1))).toBe("done");
  });
});

describe("dayWork", () => {
  it("lists the required steps, and the mistakes while there are any", () => {
    const steps = kinds("learn", "review", "mix", "test", "exam", "extra");
    expect(dayWork(steps, false)).toEqual([0, 2, 3]);
    expect(dayWork(steps, true)).toEqual([0, 1, 2, 3]);
  });

  it("lists everything on a day without required steps", () => {
    expect(dayWork(kinds("review", "exam", "exam"), false)).toEqual([1, 2]);
  });
});

describe("planDayAction", () => {
  it("starts the next step of an open day, the mistakes before the exam", () => {
    const started = {
      ...FIRST_DONE,
      done: { "1": { "0": "2026-11-20" } },
    };
    expect(planDayAction(view(started, "2026-11-20", 1), 0)).toEqual({
      kind: "step",
      step: 2,
    });
    expect(planDayAction(view(started, "2026-11-20", 1), 4)).toEqual({
      kind: "step",
      step: 1,
    });
  });

  it("opens the full exam on the last day once nothing else is left", () => {
    expect(planDayAction(view(TWO_DONE, "2026-11-21", 2), 0)).toEqual({
      kind: "exam",
      step: 1,
    });
  });

  it("leads from a finished day to the next one, else to its mistakes, else to an exam", () => {
    expect(planDayAction(view(FIRST_DONE, "2026-11-20", 0), 3)).toEqual({
      kind: "day",
      day: 1,
    });
    expect(planDayAction(view(TWO_DONE, "2026-11-20", 1), 3)).toEqual({
      kind: "mistakes",
    });
    expect(planDayAction(view(TWO_DONE, "2026-11-20", 1), 0)).toEqual({
      kind: "exam",
      step: 3,
    });
  });

  it("leads back from a closed day and from an old one", () => {
    expect(planDayAction(view(FIRST_DONE, "2026-11-20", 2), 0)).toEqual({
      kind: "day",
      day: 1,
    });
    expect(planDayAction(view(TWO_DONE, "2026-11-21", 0), 0)).toEqual({
      kind: "day",
      day: 2,
    });
  });
});

describe("isBackAfterBreak", () => {
  it("greets on the waiting day after missed days", () => {
    expect(isBackAfterBreak(view(FIRST_DONE, "2026-11-23", 1))).toBe(true);
    expect(isBackAfterBreak(view(FIRST_DONE, "2026-11-23", 0))).toBe(false);
    expect(isBackAfterBreak(view(FIRST_DONE, "2026-11-20", 1))).toBe(false);
  });

  it("does not greet again once a step is done or while catching up", () => {
    const started = { ...FIRST_DONE, done: { "1": { "0": "2026-11-23" } } };
    expect(isBackAfterBreak(view(started, "2026-11-23", 1))).toBe(false);
    const caughtUp = { completed: { "0": "2026-11-23" } };
    expect(isBackAfterBreak(view(caughtUp, "2026-11-23", 1))).toBe(false);
  });
});

describe("planExamHref", () => {
  it("names the step the exam counts for", () => {
    expect(planExamHref(2, 1, 3)).toBe("/exam?category=2&planStep=1.3");
    expect(planExamHref(2, 1, null)).toBe("/exam?category=2");
  });
});
