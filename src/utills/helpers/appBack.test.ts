import { describe, expect, it } from "vitest";
import { stepsBackTo } from "./appBack";

describe("stepsBackTo", () => {
  it("counts the steps to the nearest earlier page", () => {
    expect(stepsBackTo(["/app", "/app/profile"], 1, "/app")).toBe(1);
    // After a login: the login page and a second profile lie in between.
    const paths = ["/app", "/app/profile", "/app/profile", "/app/profile"];
    expect(stepsBackTo(paths, 3, "/app")).toBe(3);
    expect(stepsBackTo(["/app", "/privacy", "/app", "/auth"], 3, "/app")).toBe(
      1,
    );
  });

  it("does not count the page itself or what lies ahead", () => {
    expect(stepsBackTo(["/app"], 0, "/app")).toBeNull();
    expect(
      stepsBackTo(["/plan", "/app/profile", "/app"], 1, "/app"),
    ).toBeNull();
    expect(stepsBackTo([], 0, "/app")).toBeNull();
  });
});
