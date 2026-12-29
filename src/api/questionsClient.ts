import BaseApi from "./BaseApi";
import {
  DECK_BATCH_SIZE,
  type TicketFilter,
} from "@/utills/helpers/ticketDeck";
import type { ExamQuestion, QuestionsResponse } from "@/lib/types/exam";

/** One batch (from 1) of the app's tickets. The website's pages load theirs on the server, `questions.ts`. */
export async function fetchTicketBatch(
  { categoryId, subjectId }: TicketFilter,
  batch: number,
  lang: string,
): Promise<{ questions: ExamQuestion[]; total: number }> {
  const res = await BaseApi.get<QuestionsResponse>("/questions", {
    params: {
      category: categoryId,
      subjects: subjectId ?? "",
      page: batch,
      size: DECK_BATCH_SIZE,
      lang,
    },
  });
  return { questions: res.data.items, total: res.data.total };
}

/** One ticket by its number; an unknown number is a 404. */
export async function fetchTicket(
  questionId: string,
  lang: string,
): Promise<ExamQuestion> {
  const res = await BaseApi.get<ExamQuestion>(`/questions/${questionId}`, {
    params: { lang },
  });
  return res.data;
}
