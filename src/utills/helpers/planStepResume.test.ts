import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  STEP_RESUME_LIMIT,
  STEP_RESUME_MAX_AGE_MS,
  clearStepResume,
  hasStepResume,
  readStepResume,
  saveStepResume,
  stepResumeKey,
} from "./planStepResume";
import { memoryStorage } from "./studyPlanTestUtils";

beforeEach(() => vi.stubGlobal("localStorage", memoryStorage()));
afterEach(() => vi.unstubAllGlobals());

const key = stepResumeKey({
  categoryId: 1,
  dayCount: 14,
  startDay: "2026-12-01",
  dayIndex: 0,
  stepIndex: 0,
  dayHash: "abc",
});

describe("plan step resume", () => {
  it("brings back the saved position and answers", () => {
    saveStepResume(key, { pos: 4, answers: { "12": "b" } }, 1000);
    expect(readStepResume(key, 12, 2000)).toEqual({
      pos: 4,
      answers: { "12": "b" },
      at: 1000,
    });
  });

  it("a changed day (other hash) or another step starts fresh", () => {
    saveStepResume(key, { pos: 4, answers: {} }, 1000);
    expect(readStepResume(key.replace(":abc", ":xyz"), 12, 1000)).toBeNull();
    expect(readStepResume(key.replace(":0:0:", ":0:1:"), 12, 1000)).toBeNull();
  });

  it("ignores a position past the step's end and old entries", () => {
    saveStepResume(key, { pos: 9, answers: {} }, 1000);
    expect(readStepResume(key, 9, 1000)).toBeNull();
    expect(readStepResume(key, 12, 1000 + STEP_RESUME_MAX_AGE_MS)).toBeNull();
  });

  it("says whether a step has a place past its start", () => {
    expect(hasStepResume(key, 1000)).toBe(false);
    saveStepResume(key, { pos: 0, answers: { "1": "a" } }, 1000);
    expect(hasStepResume(key, 1000)).toBe(false);
    saveStepResume(key, { pos: 3, answers: {} }, 1000);
    expect(hasStepResume(key, 1000)).toBe(true);
  });

  it("clears a finished step", () => {
    saveStepResume(key, { pos: 2, answers: {} }, 1000);
    clearStepResume(key, 1000);
    expect(readStepResume(key, 12, 1000)).toBeNull();
  });

  it("keeps only the newest steps", () => {
    for (let i = 0; i < STEP_RESUME_LIMIT + 3; i++) {
      saveStepResume(`k${i}`, { pos: 1, answers: {} }, 1000 + i);
    }
    expect(readStepResume("k0", 5, 2000)).toBeNull();
    expect(readStepResume(`k${STEP_RESUME_LIMIT + 2}`, 5, 2000)).not.toBeNull();
  });

  it("survives broken storage", () => {
    localStorage.setItem("prava.studyPlan.stepResume.v1", "{not json");
    expect(readStepResume(key, 12, 1000)).toBeNull();
    saveStepResume(key, { pos: 1, answers: {} }, 1000);
    expect(readStepResume(key, 12, 1000)?.pos).toBe(1);
  });
});
