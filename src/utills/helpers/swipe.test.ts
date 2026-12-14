import { describe, expect, it } from "vitest";
import { dragAxis, swipeDirection } from "./swipe";

const PHONE = 390;
const TABLET = 1024;

describe("dragAxis", () => {
  it("waits until the finger has really moved", () => {
    expect(dragAxis(6, 4)).toBeNull();
    expect(dragAxis(-9, 9)).toBeNull();
  });

  it("reads a scroll that drifts sideways as vertical", () => {
    expect(dragAxis(-60, 360)).toBe("vertical");
    expect(dragAxis(90, -300)).toBe("vertical");
  });

  it("gives diagonal drags to scrolling", () => {
    expect(dragAxis(50, 50)).toBe("vertical");
    expect(dragAxis(70, 50)).toBe("vertical");
  });

  it("reads a mostly sideways drag as horizontal, both ways", () => {
    expect(dragAxis(40, 10)).toBe("horizontal");
    expect(dragAxis(-40, -10)).toBe("horizontal");
  });
});

describe("swipeDirection", () => {
  it("accepts a long slow drag", () => {
    expect(swipeDirection(-100, 900, PHONE)).toBe("left");
    expect(swipeDirection(100, 900, PHONE)).toBe("right");
  });

  it("accepts a short fast flick", () => {
    expect(swipeDirection(-50, 90, PHONE)).toBe("left");
  });

  it("ignores a short slow drag and a tiny fast one", () => {
    expect(swipeDirection(-60, 600, PHONE)).toBeNull();
    expect(swipeDirection(25, 20, PHONE)).toBeNull();
  });

  it("caps the distance on wide screens", () => {
    expect(swipeDirection(125, 2000, TABLET)).toBe("right");
  });
});
