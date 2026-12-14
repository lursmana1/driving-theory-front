import { useCallback, useMemo, useState } from "react";
import type { ExamQuestion } from "@/lib/types/exam";
import type { CategoryExamRules } from "@/CONSTS/categories";
import { AUTO_ADVANCE_STORAGE_KEY } from "@/CONSTS/QuizExamConstats";
import {
  markSkipped,
  nextOpenIndex,
} from "@/utills/helpers/examQuestionStates";
import { getAnswers } from "@/utills/helpers/getAnswers";
import useArrowNavigation from "@/utills/helpers/hooks/useArrowNavigation";
import useAnswerKeyboard from "@/utills/helpers/hooks/useAnswerKeyboard";
import { useExamProgress } from "@/utills/helpers/hooks/useExamProgress";
import { useQuestionNavigation } from "@/utills/helpers/hooks/useQuizNavigation";
import { useAutoAdvance } from "./useAutoAdvance";
import { useExamFinish } from "./useExamFinish";
import { useExamAnswer } from "./useExamAnswer";

/** A running exam: everything its screens need. */
export type ExamSession = ReturnType<typeof useExamQuiz>;

export function useExamQuiz(
  questions: ExamQuestion[],
  attemptId?: number | null,
  endDate?: string | null,
  onRestart?: () => void,
  examRules?: CategoryExamRules,
  createdAt?: string | null,
) {
  const safeQuestions = useMemo(
    () => (Array.isArray(questions) ? questions : []),
    [questions],
  );

  const [answersById, setAnswersById] = useState<Record<string, string>>({});
  const [correctById, setCorrectById] = useState<Record<string, boolean>>({});
  /** Answers sent to the server and not answered yet. */
  const [sendingCount, setSendingCount] = useState(0);
  /** The user closed the result window to look at the finished exam. */
  const [resultClosed, setResultClosed] = useState(false);

  const { autoAdvance, handleAutoAdvanceChange, timeoutRef } = useAutoAdvance(
    AUTO_ADVANCE_STORAGE_KEY,
  );

  const totalQuestions = examRules?.totalQuestions ?? questions.length;
  const passScore = examRules?.passScore ?? totalQuestions;
  const maxMistakes = examRules?.maxMistakes ?? 0;

  const examQuestions = useMemo(
    () => safeQuestions.slice(0, totalQuestions),
    [safeQuestions, totalQuestions],
  );

  const { states, score, mistake, totalAnswered } = useExamProgress(
    examQuestions,
    answersById,
    correctById,
  );

  const finish = useExamFinish({
    attemptId,
    endDate,
    createdAt,
    examQuestions,
    answersById,
    correctById,
    totalAnswered,
    totalQuestions,
    mistake,
    maxMistakes,
    sendingCount,
  });

  // The questions stand still behind the result window.
  const nav = useQuestionNavigation(
    examQuestions.length,
    finish.examEnded && !resultClosed,
  );
  useArrowNavigation(nav.prev, nav.next);

  const q = examQuestions[nav.index];
  const qId = q ? String(q.id) : "";
  const selectedAnswer = answersById[qId] ?? null;
  const answers = q ? getAnswers(q) : [];

  const nextOpen = nextOpenIndex(examQuestions, answersById, nav.index);
  const numberStates = markSkipped(states, nav.leftIndexes);

  const { handleSelect } = useExamAnswer({
    q,
    qId,
    selectedAnswer,
    examFinished: finish.examFinished,
    examFailed: finish.examFailed,
    navIndex: nav.index,
    nextOpen,
    autoAdvance,
    timeoutRef,
    attemptId,
    goTo: nav.goTo,
    setAnswersById,
    setCorrectById,
    setSendingCount,
    setIsTimeUp: finish.setIsTimeUp,
  });

  const resetNav = nav.reset;
  const resetFinish = finish.resetFinish;

  const onReset = useCallback(() => {
    resetNav();
    setAnswersById({});
    setCorrectById({});
    setResultClosed(false);
    resetFinish();
  }, [resetNav, resetFinish]);

  const handleRestart = useCallback(() => {
    onReset();
    onRestart?.();
  }, [onReset, onRestart]);

  useAnswerKeyboard(
    finish.examEnded || !!selectedAnswer,
    answers,
    handleSelect,
  );

  return {
    q,
    qId,
    answers,
    selectedAnswer,
    /** null while the server verdict for the current pick is still in flight. */
    selectedCorrect: qId in correctById ? correctById[qId] : null,
    nav,
    /** What every question's number shows, in exam order. */
    numberStates,
    examFinished: finish.examFinished,
    examFailed: finish.examFailed,
    examEnded: finish.examEnded,
    score,
    mistake,
    isTimeUp: finish.isTimeUp,
    timerRestartKey: finish.timerRestartKey,
    handleRestart,
    resultClosed,
    closeResult: () => setResultClosed(true),
    openResult: () => setResultClosed(false),
    handleSelect,
    handleTimeUp: finish.handleTimeUp,
    autoAdvance,
    handleAutoAdvanceChange,
    /** Answered, and nothing moves on by itself. */
    waitsForUser:
      !!selectedAnswer && (!autoAdvance || numberStates[nav.index] === "wrong"),
    /** From an answered question to the next unanswered one; in a finished exam, to the next one. */
    goOn: () =>
      finish.examEnded || nextOpen === null ? nav.next() : nav.goTo(nextOpen),
    safeQuestions: examQuestions,
    examRules: { totalQuestions, passScore, maxMistakes },
    finishResult: finish.finishResult,
    elapsedSeconds: finish.elapsedSeconds,
    wrongQuestions: finish.wrongQuestions,
    reviewReady: finish.reviewReady,
  };
}
