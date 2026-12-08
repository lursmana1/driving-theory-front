import { describe, expect, it } from "vitest";
import { showsSiteFooter } from "./footerPlacement";

describe("showsSiteFooter", () => {
  it("shows the footer on content pages", () => {
    expect(showsSiteFooter("/")).toBe(true);
    expect(showsSiteFooter("/driving-licence/registration")).toBe(true);
    expect(showsSiteFooter("/blogs/40")).toBe(true);
    expect(showsSiteFooter("/city-exam/gori")).toBe(true);
    expect(showsSiteFooter("/signs/category/priority")).toBe(true);
  });

  it("hides it on app screens", () => {
    for (const path of [
      "/plan",
      "/plan/day/3",
      "/subjectpicker",
      "/exam",
      "/tickets/1",
      "/practice",
      "/profile",
      "/auth",
    ]) {
      expect(showsSiteFooter(path)).toBe(false);
    }
  });

  it("matches whole path segments only", () => {
    expect(showsSiteFooter("/signsx")).toBe(false);
  });
});
