import { describe, expect, it } from "vitest";
import { distanceAt, pathLength, poseAt, type Segment } from "./motion";

const path: Segment[] = [
  { type: "line", from: [0, 200], to: [0, 100] },
  { type: "arc", center: [-100, 100], r: 100, from: 0, to: -90 },
  { type: "line", from: [-100, 0], to: [-300, 0] },
];

describe("poseAt", () => {
  it("follows a left turn without a jump in place or direction", () => {
    expect(poseAt(path, 0)).toEqual({ x: 0, y: 200, heading: -90 });
    const step = 2;
    for (let d = step; d <= pathLength(path); d += step) {
      const a = poseAt(path, d - step);
      const b = poseAt(path, d);
      expect(Math.hypot(b.x - a.x, b.y - a.y)).toBeLessThanOrEqual(step + 1e-6);
      const turn = Math.abs(((b.heading - a.heading + 540) % 360) - 180);
      expect(turn).toBeLessThan(2);
    }
  });

  it("stays at the end of the path", () => {
    expect(poseAt(path, 99999)).toMatchObject({ x: -300, y: 0 });
  });
});

describe("distanceAt", () => {
  const keys = [
    { t: 1, d: 10, v: 0 },
    { t: 2, d: 60, v: 100 },
    { t: 3, d: 160, v: 100 },
  ];

  it("hits the keys and waits before the first one", () => {
    expect([0, 1, 2, 3, 9].map((t) => distanceAt(keys, t))).toEqual([10, 10, 60, 160, 160]);
  });

  it("keeps the speed across a key", () => {
    const speed = (t: number) => (distanceAt(keys, t + 0.001) - distanceAt(keys, t)) / 0.001;
    expect(speed(1.999)).toBeCloseTo(speed(2), 0);
  });
});
