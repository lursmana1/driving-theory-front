"use client";

import { useLocale } from "next-intl";
import { getLocalizedSubjects } from "@/CONSTS/subjects";
import {
  topicProgress,
  type TopicProgress,
} from "@/utills/helpers/ticketAnswers";
import { useCategorySubjects } from "./useCategorySubjects";
import { useTicketAnswers } from "./useTicketAnswers";

/** The topics of a category that have tickets, with the learner's progress. Without a connection: all topics, no counts. */
export function useTopicProgress(categoryId: number): TopicProgress[] {
  const locale = useLocale();
  const { answers } = useTicketAnswers();
  const counted = useCategorySubjects(categoryId, locale);

  const topics = counted
    ? counted
        .filter(({ questionsCount }) => questionsCount > 0)
        .map(({ id, name, questionsCount }) => ({
          id,
          name,
          total: questionsCount,
        }))
    : getLocalizedSubjects(locale).map(({ id, name }) => ({
        id,
        name,
        total: null,
      }));
  return topicProgress(topics, answers, categoryId);
}
