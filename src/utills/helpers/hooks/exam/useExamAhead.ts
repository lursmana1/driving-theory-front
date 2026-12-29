import { useEffect, useState } from "react";
import { loadGuestExamAhead, loadRulesAhead } from "@/api/examAhead";
import { useAuth } from "@/contexts/UserContext";
import type { ExamQuestion } from "@/lib/types/exam";
import type { ExamTopics } from "@/utills/helpers/examTopics";

const NONE: ExamQuestion[] = [];

/** On the start screen: loads what may come before „start“. Returns a guest's questions, so that the photos can come too. */
export function useExamAhead(
  locale: string,
  categoryId: number,
  topics: ExamTopics,
): ExamQuestion[] {
  const { user, loading } = useAuth();
  const [questions, setQuestions] = useState(NONE);
  const isSignedIn = !!user;
  // The same text as in the exam's address.
  const subjects = topics?.join(",");

  useEffect(() => {
    if (loading) return;
    if (isSignedIn) {
      loadRulesAhead(categoryId);
      return;
    }
    let isOld = false;
    const params = { lang: locale, categories: String(categoryId), subjects };
    void loadGuestExamAhead(params).then((exam) => {
      if (!isOld) setQuestions(exam.questions);
    });
    return () => {
      isOld = true;
    };
  }, [loading, isSignedIn, locale, categoryId, subjects]);

  return questions;
}
