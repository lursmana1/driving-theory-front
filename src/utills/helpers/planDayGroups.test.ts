import { describe, expect, it } from "vitest";
import { dayRange, finishedDayGroups, planDayGroups } from "./planDayGroups";

const sizes = (count: number) => {
  const { next, later } = planDayGroups(Array.from({ length: count }));
  return [next.length, later.length];
};

describe("planDayGroups", () => {
  it("shows the next days and folds the rest, in order", () => {
    expect(sizes(27)).toEqual([5, 22]);
    expect(planDayGroups([1, 2, 3, 4, 5, 6, 7])).toEqual({
      next: [1, 2, 3, 4, 5],
      later: [6, 7],
    });
  });

  it("folds nothing near the end", () => {
    expect(sizes(5)).toEqual([5, 0]);
    expect(sizes(1)).toEqual([1, 0]);
    expect(sizes(0)).toEqual([0, 0]);
  });

  it("never folds a single day", () => {
    expect(sizes(6)).toEqual([6, 0]);
  });
});

describe("finishedDayGroups", () => {
  it("keeps the last finished day out of the fold", () => {
    expect(finishedDayGroups([1, 2, 3, 4])).toEqual({
      earlier: [1, 2, 3],
      last: [4],
    });
  });

  it("never folds a single day", () => {
    expect(finishedDayGroups([])).toEqual({ earlier: [], last: [] });
    expect(finishedDayGroups([1])).toEqual({ earlier: [], last: [1] });
    expect(finishedDayGroups([1, 2])).toEqual({ earlier: [], last: [1, 2] });
  });
});

describe("dayRange", () => {
  it("names the first and the last day, counted from 1", () => {
    expect(dayRange([{ index: 15 }, { index: 16 }, { index: 17 }])).toBe(
      "16–18",
    );
    expect(dayRange([])).toBe("");
  });
});
