import { beforeEach, describe, expect, it, vi } from "vitest";

const api = vi.hoisted(() => ({
  fetchExamClient: vi.fn(),
  getExamRulesForCategory: vi.fn(),
}));
vi.mock("./examAttempts", () => api);

const RULES = { totalQuestions: 30, passScore: 25, maxMistakes: 5 };
const GUEST = { lang: "ka", categories: "1" };
const SIGNED_IN = { ...GUEST, authenticated: true };

/** A fresh module per test: what is loaded ahead lives in it. */
async function freshModule() {
  vi.resetModules();
  return import("./examAhead");
}

beforeEach(() => {
  let made = 0;
  api.fetchExamClient.mockReset();
  api.fetchExamClient.mockImplementation(async () => ({ exam: ++made }));
  api.getExamRulesForCategory.mockReset();
  api.getExamRulesForCategory.mockResolvedValue(RULES);
});

describe("takeExam for a guest", () => {
  it("gives the exam loaded ahead, and only once", async () => {
    const { loadGuestExamAhead, takeExam } = await freshModule();
    await loadGuestExamAhead(GUEST);
    expect(await takeExam(GUEST)).toEqual({ exam: 1 });
    expect(await takeExam(GUEST)).toEqual({ exam: 2 });
  });

  it("loads the same choice ahead only once", async () => {
    const { loadGuestExamAhead } = await freshModule();
    await Promise.all([loadGuestExamAhead(GUEST), loadGuestExamAhead(GUEST)]);
    expect(api.fetchExamClient).toHaveBeenCalledTimes(1);
  });

  it("does not give another category's exam", async () => {
    const { loadGuestExamAhead, takeExam } = await freshModule();
    await loadGuestExamAhead(GUEST);
    const other = { ...GUEST, categories: "3" };
    await takeExam(other);
    expect(api.fetchExamClient).toHaveBeenLastCalledWith(other);
  });

  it("asks again when loading ahead failed", async () => {
    const { loadGuestExamAhead, takeExam } = await freshModule();
    api.fetchExamClient.mockResolvedValueOnce({ error: "load_failed" });
    await loadGuestExamAhead(GUEST);
    expect(await takeExam(GUEST)).toEqual({ exam: 1 });
  });
});

describe("takeExam for a signed-in learner", () => {
  it("never starts the attempt ahead, only brings the rules", async () => {
    const { loadRulesAhead, takeExam } = await freshModule();
    loadRulesAhead(1);
    expect(api.fetchExamClient).not.toHaveBeenCalled();
    await takeExam(SIGNED_IN);
    expect(api.fetchExamClient).toHaveBeenCalledWith({
      ...SIGNED_IN,
      examRules: RULES,
    });
  });

  it("does not use a guest's exam from before the login", async () => {
    const { loadGuestExamAhead, takeExam } = await freshModule();
    await loadGuestExamAhead(GUEST);
    expect(await takeExam(SIGNED_IN)).toEqual({ exam: 2 });
  });

  it("starts without the rules when they did not load", async () => {
    const { loadRulesAhead, takeExam } = await freshModule();
    api.getExamRulesForCategory.mockRejectedValueOnce(new Error("offline"));
    loadRulesAhead(1);
    await takeExam(SIGNED_IN);
    expect(api.fetchExamClient).toHaveBeenCalledWith(
      expect.objectContaining({ examRules: undefined }),
    );
  });
});
