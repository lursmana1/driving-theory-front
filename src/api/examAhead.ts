import type { CategoryExamRules } from "@/CONSTS/categories";
import {
  fetchExamClient,
  getExamRulesForCategory,
  type FetchExamClientParams,
  type FetchExamClientResult,
} from "./examAttempts";

/** A guest's next exam, loaded while they are still on the start screen. One is enough: the last choice. */
let guestExam: { key: string; loading: Promise<FetchExamClientResult> } | null =
  null;

/** A signed-in learner's 30 minutes start on the server with the questions, so only the rules may come early. */
let rules: { categoryId: string; loading: Promise<CategoryExamRules> } | null =
  null;

const keyOf = ({ lang, categories, subjects }: FetchExamClientParams) =>
  [lang, categories, subjects].join("|");

/** Loads a guest's exam before they tap „start“. */
export function loadGuestExamAhead(
  params: FetchExamClientParams,
): Promise<FetchExamClientResult> {
  const key = keyOf(params);
  if (guestExam?.key !== key) {
    guestExam = { key, loading: fetchExamClient(params) };
  }
  return guestExam.loading;
}

/** Loads the category's rules before a signed-in learner taps „start“: one request less to wait for. */
export function loadRulesAhead(categoryId: number) {
  const key = String(categoryId);
  if (rules?.categoryId === key) return;
  rules = { categoryId: key, loading: getExamRulesForCategory(categoryId) };
  // Not lost: the exam asks for the rules again.
  rules.loading.catch(() => {
    rules = null;
  });
}

async function takeGuestExam(params: FetchExamClientParams) {
  if (guestExam?.key !== keyOf(params)) return null;
  const { loading } = guestExam;
  // Every exam is given out once: the next one has other questions.
  guestExam = null;
  const exam = await loading;
  return exam.error ? null : exam;
}

async function takeRules(params: FetchExamClientParams) {
  if (rules?.categoryId !== params.categories) return undefined;
  return rules?.loading.catch(() => undefined);
}

/** An exam to start now: what was loaded ahead for this choice, the rest from the server. */
export async function takeExam(
  params: FetchExamClientParams,
): Promise<FetchExamClientResult> {
  if (params.authenticated) {
    return fetchExamClient({ ...params, examRules: await takeRules(params) });
  }
  return (await takeGuestExam(params)) ?? fetchExamClient(params);
}
