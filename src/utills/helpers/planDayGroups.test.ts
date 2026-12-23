import { describe, expect, it } from "vitest";
import { planDayGroups } from "./planDayGroups";

const days = (count: number) => Array.from({ length: count }, (_, i) => i);
const sizes = (count: number, done: number) => {
  const { finished, next, later } = planDayGroups(days(count), (d) => d < done);
  return [finished.length, next.length, later.length];
};

describe("planDayGroups", () => {
  it("a new plan: a week, then the rest", () => {
    expect(sizes(28, 0)).toEqual([0, 7, 21]);
  });

  it("today is the first of the next days, wherever the plan is", () => {
    expect(planDayGroups(days(60), (d) => d < 20).next[0]).toBe(20);
    expect(sizes(60, 20)).toEqual([20, 7, 33]);
  });

  it("near the end nothing is left for later", () => {
    expect(sizes(28, 25)).toEqual([25, 3, 0]);
  });

  it("a finished plan has only finished days", () => {
    expect(sizes(28, 28)).toEqual([28, 0, 0]);
  });

  it("a short plan fits in one block", () => {
    expect(sizes(7, 0)).toEqual([0, 7, 0]);
  });
});
