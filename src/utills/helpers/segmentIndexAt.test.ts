import { describe, expect, it } from "vitest";
import { segmentIndexAt } from "./segmentIndexAt";

describe("segmentIndexAt", () => {
  it("finds the segment under the finger", () => {
    expect(segmentIndexAt(0, 300, 30)).toBe(0);
    expect(segmentIndexAt(9.9, 300, 30)).toBe(0);
    expect(segmentIndexAt(10, 300, 30)).toBe(1);
    expect(segmentIndexAt(155, 300, 30)).toBe(15);
  });

  it("stays on the first / last one when the finger slides past the ends", () => {
    expect(segmentIndexAt(-40, 300, 30)).toBe(0);
    expect(segmentIndexAt(300, 300, 30)).toBe(29);
    expect(segmentIndexAt(420, 300, 30)).toBe(29);
  });
});
