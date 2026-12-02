/**
 * Where the user stopped inside an open plan step (card / ticket position and
 * the answers so far), so Back, a reload or a phone that killed the tab does
 * not send them back to card 1. Browser only, per step; a finished step clears
 * its entry. The key holds the day's hash: a changed day starts fresh.
 */

const STORAGE_KEY = "prava.studyPlan.stepResume.v1";
/** Older entries are dropped (a plan day is done within a few days or never). */
export const STEP_RESUME_MAX_AGE_MS = 3 * 24 * 60 * 60 * 1000;
/** At most this many open steps are kept. */
export const STEP_RESUME_LIMIT = 20;

export type StepResume = {
  /** Index of the item the user is on. */
  pos: number;
  /** questionId → picked answer key. */
  answers: Record<string, string>;
  /** Saved at (ms). */
  at: number;
};

type Store = Record<string, StepResume>;

export type StepResumeKeyParts = {
  categoryId: number;
  dayCount: number;
  startDay: string;
  dayIndex: number;
  stepIndex: number;
  dayHash: string;
};

export function stepResumeKey(p: StepResumeKeyParts): string {
  return [
    p.categoryId,
    p.dayCount,
    p.startDay,
    p.dayIndex,
    p.stepIndex,
    p.dayHash,
  ].join(":");
}

function isResume(v: unknown): v is StepResume {
  if (!v || typeof v !== "object") return false;
  const r = v as StepResume;
  return (
    Number.isInteger(r.pos) &&
    r.pos >= 0 &&
    typeof r.at === "number" &&
    !!r.answers &&
    typeof r.answers === "object"
  );
}

function readStore(now: number): Store {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    if (!raw || typeof raw !== "object") return {};
    const store: Store = {};
    for (const [k, v] of Object.entries(raw)) {
      if (isResume(v) && now - v.at < STEP_RESUME_MAX_AGE_MS) store[k] = v;
    }
    return store;
  } catch {
    return {};
  }
}

function writeStore(store: Store) {
  try {
    const newest = Object.entries(store)
      .sort((a, b) => b[1].at - a[1].at)
      .slice(0, STEP_RESUME_LIMIT);
    if (newest.length === 0) localStorage.removeItem(STORAGE_KEY);
    else
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(Object.fromEntries(newest)),
      );
  } catch {
    // Private mode / full storage: the step just starts from the top.
  }
}

/** The saved place in a step, or null (none, too old, or past `length`). */
export function readStepResume(
  key: string,
  length: number,
  now = Date.now(),
): StepResume | null {
  const entry = readStore(now)[key];
  if (!entry || entry.pos >= length) return null;
  return entry;
}

/** Whether the step has a saved place (the day list then says "continue"). */
export function hasStepResume(key: string, now = Date.now()): boolean {
  const entry = readStore(now)[key];
  return !!entry && entry.pos > 0;
}

export function saveStepResume(
  key: string,
  value: Omit<StepResume, "at">,
  now = Date.now(),
) {
  const store = readStore(now);
  store[key] = { ...value, at: now };
  writeStore(store);
}

export function clearStepResume(key: string, now = Date.now()) {
  const store = readStore(now);
  if (!(key in store)) return;
  delete store[key];
  writeStore(store);
}
