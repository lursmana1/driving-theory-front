import { PUBLIC_CACHE, publicApiGet } from "@/api/publicApi";
import type { ExamQuestion, QuestionsResponse } from "@/lib/types/exam";

export type TicketQuestionsResult = {
  questions: ExamQuestion[];
  page: number;
  total: number;
};

type TicketQuestionsParams = {
  locale: string;
  categoryId: number;
  page: number;
  size: number;
  subjects: string;
  questionId: string;
};

export async function getTicketQuestions(
  params: TicketQuestionsParams,
): Promise<TicketQuestionsResult> {
  // Cached for everyone (same tickets for every visitor), see PUBLIC_CACHE.
  const opts = { locale: params.locale, cache: PUBLIC_CACHE.questions };

  if (params.questionId) {
    const one = await publicApiGet<ExamQuestion | null>(
      `/questions/${params.questionId}`,
      { ...opts, params: { lang: params.locale } },
    );
    const questions = one ? [one] : [];
    return { questions, page: 1, total: questions.length };
  }

  const questionsRes = await publicApiGet<QuestionsResponse>("/questions", {
    ...opts,
    params: {
      category: params.categoryId,
      subjects: params.subjects,
      page: params.page,
      size: params.size,
      lang: params.locale,
    },
  });
  const rawItems: unknown = questionsRes?.items ?? questionsRes;
  const questions = Array.isArray(rawItems)
    ? (rawItems as ExamQuestion[])
    : rawItems
      ? [rawItems as ExamQuestion]
      : [];

  return {
    questions,
    page: questionsRes?.page ?? params.page,
    total: questionsRes?.total ?? questions.length,
  };
}
