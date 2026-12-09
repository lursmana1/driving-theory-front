import { describe, expect, it } from "vitest";
import { circlePath, figureEightPath, treeRow } from "./yardMapShapes";

/** Every point a path visits, as [x, y]. */
const points = (d: string) =>
  [...d.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)].map((m) => [
    Number(m[1]),
    Number(m[2]),
  ]);

describe("figureEightPath", () => {
  const a = { x: 100, y: 100 };
  const b = { x: 100, y: 260 };

  it("keeps every point on a ring and outside the other ring", () => {
    const d = figureEightPath(a, b, 100, { on: "b", from: 60, to: 120 });
    for (const [x, y] of points(d)) {
      const toA = Math.hypot(x - a.x, y - a.y);
      const toB = Math.hypot(x - b.x, y - b.y);
      expect(Math.min(Math.abs(toA - 100), Math.abs(toB - 100))).toBeLessThan(
        0.2,
      );
      expect(Math.min(toA, toB)).toBeGreaterThan(99.8);
    }
  });

  it("leaves the gap open", () => {
    const d = figureEightPath(a, b, 100, { on: "b", from: 60, to: 120 });
    const bottom = points(d).filter(([, y]) => y > 340);
    expect(bottom.every(([x]) => Math.abs(x - 100) > 45)).toBe(true);
  });
});

it("leaves a gap that wraps through 180° open", () => {
  const left = { x: 300, y: 100 };
  const right = { x: 460, y: 100 };
  const d = figureEightPath(left, right, 100, { on: "a", from: 150, to: -150 });
  const westmost = points(d).filter(([x]) => x < 220);
  expect(westmost.every(([, y]) => Math.abs(y - 100) > 45)).toBe(true);
});

describe("circlePath", () => {
  it("starts on the left edge", () => {
    expect(circlePath({ x: 50, y: 40 }, 10).startsWith("M40 40")).toBe(true);
  });
});

describe("treeRow", () => {
  it("includes both ends", () => {
    expect(treeRow("y", 5, 0, 100, 50, 3)).toEqual([
      { x: 5, y: 0, r: 3 },
      { x: 5, y: 50, r: 3 },
      { x: 5, y: 100, r: 3 },
    ]);
  });
});
