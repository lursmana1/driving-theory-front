import { describe, expect, it } from "vitest";
import { isActivePath, isUnderPath } from "./pathMatch";

describe("isUnderPath", () => {
  it("matches the page itself and pages under it", () => {
    expect(isUnderPath("/plan", "/plan")).toBe(true);
    expect(isUnderPath("/plan/day/3", "/plan")).toBe(true);
  });

  it("matches whole path segments only", () => {
    expect(isUnderPath("/planner", "/plan")).toBe(false);
  });
});

describe("isActivePath", () => {
  it("keeps the home link for the home page only", () => {
    expect(isActivePath("/", "/")).toBe(true);
    expect(isActivePath("/plan", "/")).toBe(false);
  });

  it("ignores the category id and the query of the link", () => {
    expect(isActivePath("/tickets/4", "/tickets/1")).toBe(true);
    expect(isActivePath("/tickets/4", "/tickets/1?page=2")).toBe(true);
    expect(isActivePath("/signs", "/tickets/1")).toBe(false);
  });
});
