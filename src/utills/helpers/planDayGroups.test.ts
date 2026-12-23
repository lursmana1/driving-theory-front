import { describe, expect, it } from "vitest";
import { planDayGroups } from "./planDayGroups";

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
