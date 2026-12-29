import { afterEach, describe, expect, it, vi } from "vitest";
import { APP_START_SCRIPT } from "./appLanguage";

/** Where the app goes from `path` when it starts there; null when it stays. */
function startAt(path: string, saved: string | null, isApp = true) {
  const [pathname, hash] = path.split("#");
  const replace = vi.fn();
  vi.stubGlobal("location", { pathname, hash: hash ?? "", replace });
  vi.stubGlobal("localStorage", { getItem: () => saved });
  vi.stubGlobal("matchMedia", () => ({ matches: isApp }));
  new Function(APP_START_SCRIPT)();
  return replace.mock.calls[0]?.[0] ?? null;
}

describe("the app's start", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("opens in the language chosen before", () => {
    expect(startAt("/app", '"ru"')).toBe("/ru/app");
    expect(startAt("/app", '"ka"')).toBeNull();
    expect(startAt("/app", null)).toBeNull();
    expect(startAt("/app", "broken")).toBeNull();
  });

  it("ends a Google login on the app's profile", () => {
    expect(startAt("/profile", null)).toBe("/app/profile");
    expect(startAt("/profile", '"en"')).toBe("/en/app/profile");
  });

  it("leaves other pages, a part of the profile and the website alone", () => {
    expect(startAt("/app/tickets", '"en"')).toBeNull();
    expect(startAt("/profile#exams", null)).toBeNull();
    expect(startAt("/app", '"en"', false)).toBeNull();
    expect(startAt("/profile", null, false)).toBeNull();
  });
});
