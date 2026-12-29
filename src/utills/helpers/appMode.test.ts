import { describe, expect, it } from "vitest";
import { appPathFor } from "./appMode";

describe("appPathFor", () => {
  it("leads the front page to the app's first screen", () => {
    expect(appPathFor("/", "")).toBe("/app");
  });

  it("leads the website's exam start to the app's own", () => {
    expect(appPathFor("/subjectpicker", "?category=3")).toBe("/app/exam");
  });

  it("goes on with the tickets on the plain link", () => {
    expect(appPathFor("/tickets/1", "")).toBe("/app/tickets");
    expect(appPathFor("/tickets/1", "?page=3")).toBe("/app/tickets");
  });

  it("keeps the ticket, category and topic a link asks for", () => {
    expect(appPathFor("/tickets/2", "?questionId=310")).toBe(
      "/app/tickets?questionId=310",
    );
    expect(appPathFor("/tickets/2", "")).toBe("/app/tickets?category=2");
    expect(appPathFor("/tickets/1", "?subjects=20")).toBe(
      "/app/tickets?category=1&subjects=20",
    );
  });

  it("opens the plan and the day a link asks for", () => {
    expect(appPathFor("/plan", "")).toBe("/app/plan");
    expect(appPathFor("/plan/day/2", "")).toBe("/app/plan?day=2");
    expect(appPathFor("/plan/day/2", "?step=mistakes")).toBe(
      "/app/plan?day=2&step=mistakes",
    );
  });

  it("opens the signs, the group and the sign a link asks for", () => {
    expect(appPathFor("/signs", "")).toBe("/app/signs");
    expect(appPathFor("/signs/category/service", "")).toBe(
      "/app/signs?group=6",
    );
    expect(appPathFor("/signs/category/prohibitory", "", "#3-27")).toBe(
      "/app/signs?group=3&sign=3-27",
    );
  });

  it("opens the app's profile, but a part of the website's one stays", () => {
    expect(appPathFor("/profile", "?category=3")).toBe("/app/profile");
    expect(appPathFor("/profile", "", "#exams")).toBeNull();
  });

  it("leaves every other page as it is", () => {
    for (const path of [
      "/app",
      "/app/tickets",
      "/app/exam",
      "/app/plan",
      "/app/signs",
      "/app/profile",
      "/privacy",
      "/exam",
      "/tickets",
    ]) {
      expect(appPathFor(path, "")).toBeNull();
    }
  });
});
