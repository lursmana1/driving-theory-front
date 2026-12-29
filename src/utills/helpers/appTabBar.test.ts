import { describe, expect, it } from "vitest";
import { showsAppTabBar } from "./appTabBar";

describe("showsAppTabBar", () => {
  it("shows the bar on the first screen, the tabs and their pages", () => {
    for (const path of [
      "/app",
      "/tickets/1",
      "/subjectpicker",
      "/plan",
      "/profile",
      "/signs/category/priority",
    ]) {
      expect(showsAppTabBar(path)).toBe(true);
    }
  });

  it("hides it while the learner is in the middle of something", () => {
    for (const path of ["/exam", "/plan/day/3", "/practice", "/auth"]) {
      expect(showsAppTabBar(path)).toBe(false);
    }
  });
});
