import axios from "axios";
import BaseApi from "./BaseApi";
import {
  examRulesFromCategory,
  getCategoryById,
} from "@/api/categories";
import {
  DEFAULT_CATEGORY_ID,
  inferCategoryIdFromExamRules,
  toCategoryExamRules,
  type CategoryExamRules,
} from "@/CONSTS/categories";
import { getCategoryShortLabel } from "@/CONSTS/categoryAssets";
import type { Category } from "@/lib/types/category";
import type { ExamQuestion } from "@/lib/types/exam";
import { markStatsStale } from "@/lib/statsRefresh";
import { normalizeQuestions } from "@/utills/helpers/normalizeQuestions";

export type ExamRuleEntry = {
  categoryId: number;
  questionCount: number;
  minCorrectToPass: number;
};

export type StartExamParams = {
  lang?: string;
  subjects?: string;
  categories?: string;
  count?: number;
  allSubjects?: string;
};

export type StartExamResponse = {
  attemptId: number;
  endDate: string;
  createdAt?: string;
  questions: ExamQuestion[];
  questionCount?: number;
  minCorrectToPass?: number;
};

export function examRulesFromStartResponse(
  data: Pick<StartExamResponse, "questionCount" | "minCorrectToPass">,
): CategoryExamRules | null {
  if (data.questionCount != null && data.minCorrectToPass != null) {
    return toCategoryExamRules({
      questionCount: data.questionCount,
      minCorrectToPass: data.minCorrectToPass,
    });
  }
  return null;
}

export async function getExamRulesForCategory(
  categoryId: number,
): Promise<CategoryExamRules> {
  try {
    const res = await BaseApi.get<ExamRuleEntry | ExamRuleEntry[]>(
      "/exam-attempts/rules",
      { params: { category: categoryId } },
    );
    const payload = res.data;
    const entry = Array.isArray(payload)
      ? payload.find((r) => r.categoryId === categoryId) ?? payload[0]
      : payload;
    if (entry?.questionCount != null && entry?.minCorrectToPass != null) {
      return toCategoryExamRules(entry);
    }
  } catch {
    // try category detail next
  }

  const category = await getCategoryById(categoryId);
  return examRulesFromCategory(category);
}

export type SubmitAnswerResponse = {
  correct: boolean;
};

/** The 30-minute window closed and the server already settled the attempt. */
export function isAttemptExpiredError(err: unknown): boolean {
  if (!axios.isAxiosError(err) || err.response?.status !== 400) return false;
  const message = String(
    (err.response.data as { message?: unknown } | undefined)?.message ?? "",
  );
  return message.toLowerCase().includes("expired");
}

export type FinishExamResponse = {
  completedAt: string;
  passed: boolean;
  durationSeconds: number;
};

export type AttemptSummary = {
  id: number;
  questionCount: number;
  answeredCount: number;
  correctCount: number;
  minCorrectToPass?: number | null;
  createdAt: string;
  endDate: string | null;
  completedAt: string | null;
  passed: boolean | null;
  durationSeconds: number | null;
  /** Category filter the attempt was started with (`[]` for legacy rows). */
  categories?: number[];
  /**
   * Sent by the API since 2026-11. `null` only for legacy attempts started
   * without a category; the rule-based guess below is just for those.
   */
  categoryId?: number | null;
};

export function resolveAttemptCategoryId(attempt: AttemptSummary): number | null {
  if (attempt.categoryId != null) return attempt.categoryId;
  if (attempt.categories?.length) return attempt.categories[0];
  return inferCategoryIdFromExamRules(
    attempt.questionCount,
    attempt.minCorrectToPass,
  );
}

export function getAttemptCategoryLabel(
  attempt: AttemptSummary,
  categories: Category[],
): string {
  const categoryId = resolveAttemptCategoryId(attempt);
  if (categoryId == null) return "—";
  const cat = categories.find((c) => c.id === categoryId);
  if (cat) return getCategoryShortLabel(cat.id, cat.iconKey);
  return getCategoryShortLabel(categoryId);
}

export type AttemptCounts = {
  total: number;
  passed: number;
  failed: number;
  incomplete: number;
  passRate: number;
};

export type AttemptsHistoryResponse = {
  data: AttemptSummary[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  counts: AttemptCounts;
};

export async function startPersonalizedExam(
  params: StartExamParams = {},
): Promise<StartExamResponse> {
  const searchParams = new URLSearchParams();
  if (params.lang) searchParams.set("lang", params.lang);
  if (params.count) searchParams.set("count", String(params.count));
  if (params.subjects) searchParams.set("subjects", params.subjects);
  if (params.categories) searchParams.set("categories", params.categories);
  if (params.allSubjects !== undefined)
    searchParams.set("allSubjects", String(params.allSubjects));

  const res = await BaseApi.post<StartExamResponse>(
    `/exam-attempts/start?${searchParams.toString()}`,
  );
  return res.data;
}

export type FetchExamClientParams = {
  lang: string;
  subjects?: string;
  categories?: string;
  count?: number;
  /** Sessions are cookie-only, so callers pass the resolved auth state. */
  authenticated?: boolean;
  /** Already known: saves the request for them. */
  examRules?: CategoryExamRules;
};

export type FetchExamClientResult = {
  questions: ExamQuestion[];
  attemptId: number | null;
  endDate: string | null;
  createdAt: string | null;
  examRules: CategoryExamRules;
  error?: "insufficient_questions" | "load_failed";
};

async function fetchRandomExamQuestions(
  params: FetchExamClientParams,
  examRules: CategoryExamRules,
): Promise<FetchExamClientResult> {
  const searchParams = new URLSearchParams({
    lang: params.lang,
    count: String(params.count ?? examRules.totalQuestions),
    category: params.categories ?? String(DEFAULT_CATEGORY_ID),
  });
  if (params.subjects) searchParams.set("subjects", params.subjects);

  const res = await BaseApi.get(`/questions/random?${searchParams}`);
  return {
    questions: normalizeQuestions(res.data),
    attemptId: null,
    endDate: null,
    createdAt: null,
    examRules,
  };
}

export async function fetchExamClient(
  params: FetchExamClientParams,
): Promise<FetchExamClientResult> {
  const categoryId = Number(params.categories ?? DEFAULT_CATEGORY_ID);
  const safeCategoryId = Number.isFinite(categoryId)
    ? categoryId
    : DEFAULT_CATEGORY_ID;

  let examRules: CategoryExamRules;
  try {
    examRules =
      params.examRules ?? (await getExamRulesForCategory(safeCategoryId));
  } catch {
    return {
      questions: [],
      attemptId: null,
      endDate: null,
      createdAt: null,
      examRules: { totalQuestions: 0, passScore: 0, maxMistakes: 0 },
      error: "load_failed",
    };
  }

  if (params.authenticated) {
    try {
      const data = await startPersonalizedExam({
        lang: params.lang,
        subjects: params.subjects,
        categories: params.categories,
        count: params.count ?? examRules.totalQuestions,
      });

      const rulesFromStart = examRulesFromStartResponse(data);

      return {
        questions: normalizeQuestions(data.questions),
        attemptId: data.attemptId ?? null,
        endDate: data.endDate ?? null,
        createdAt: data.createdAt ?? null,
        examRules: rulesFromStart ?? examRules,
      };
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const status = err.response?.status;
        const message = String(err.response?.data?.message ?? "");

        if (
          status === 400 &&
          message.toLowerCase().includes("insufficient")
        ) {
          return {
            questions: [],
            attemptId: null,
            endDate: null,
            createdAt: null,
            examRules,
            error: "insufficient_questions",
          };
        }

        if (status === 401 || status === 403) {
          return fetchRandomExamQuestions(params, examRules);
        }
      }
    }
  }

  try {
    return await fetchRandomExamQuestions(params, examRules);
  } catch {
    return {
      questions: [],
      attemptId: null,
      endDate: null,
      createdAt: null,
      examRules,
      error: "load_failed",
    };
  }
}

export async function finishExam(
  attemptId: number,
): Promise<FinishExamResponse> {
  const res = await BaseApi.post<FinishExamResponse>(
    `/exam-attempts/${attemptId}/finish`,
  );
  markStatsStale();
  return res.data;
}

export async function getAttempt(attemptId: number): Promise<{
  id: number;
  questionIds: number[];
  questions: ExamQuestion[];
  answers: unknown[];
  createdAt: string;
  endDate: string | null;
  completedAt: string | null;
  passed: boolean | null;
  durationSeconds: number | null;
}> {
  const res = await BaseApi.get(`/exam-attempts/${attemptId}`);
  return res.data;
}

export async function getAttemptsHistory(
  page = 1,
  size = 10,
): Promise<AttemptsHistoryResponse> {
  const res = await BaseApi.get<AttemptsHistoryResponse>("/exam-attempts", {
    params: { page, size },
  });
  return res.data;
}

export async function submitAnswer(
  attemptId: number,
  questionId: number | string,
  chosenAnswer: string,
): Promise<SubmitAnswerResponse> {
  const qId =
    typeof questionId === "number"
      ? questionId
      : parseInt(String(questionId), 10);
  const res = await BaseApi.post<SubmitAnswerResponse>(
    `/exam-attempts/${attemptId}/answer`,
    { questionId: qId, chosenAnswer },
  );
  return res.data;
}
