import { useCallback, useEffect, useRef } from "react";
import type { Dispatch, MutableRefObject, SetStateAction } from "react";
import type { ExamQuestion } from "@/lib/types/exam";
import { isAttemptExpiredError, submitAnswer } from "@/api/examAttempts";
import { AUTO_ADVANCE_DELAY_MS } from "@/CONSTS/QuizExamConstats";

type UseExamAnswerArgs = {
  q: ExamQuestion | undefined;
  qId: string;
  selectedAnswer: string | null;
  examFinished: boolean;
  examFailed: boolean;
  navIndex: number;
  /** Where auto-advance goes next; null when nothing is left to answer. */
  nextOpen: number | null;
  autoAdvance: boolean;
  timeoutRef: MutableRefObject<ReturnType<typeof setTimeout> | null>;
  attemptId?: number | null;
  goTo: (index: number) => void;
  setAnswersById: Dispatch<SetStateAction<Record<string, string>>>;
  setCorrectById: Dispatch<SetStateAction<Record<string, boolean>>>;
  setSendingCount: Dispatch<SetStateAction<number>>;
  setIsTimeUp: Dispatch<SetStateAction<boolean>>;
};

export function useExamAnswer({
  q,
  qId,
  selectedAnswer,
  examFinished,
  examFailed,
  navIndex,
  nextOpen,
  autoAdvance,
  timeoutRef,
  attemptId,
  goTo,
  setAnswersById,
  setCorrectById,
  setSendingCount,
  setIsTimeUp,
}: UseExamAnswerArgs) {
  const answeringRef = useRef(false);
  const latest = useRef({ goTo, navIndex });

  useEffect(() => {
    latest.current = { goTo, navIndex };
  }, [goTo, navIndex]);

  useEffect(() => {
    answeringRef.current = false;
  }, [qId]);

  // A manual next/swipe must cancel a pending auto-advance jump.
  useEffect(() => {
    return () => {
      if (!timeoutRef.current) return;
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    };
  }, [navIndex, timeoutRef]);

  const handleSelect = useCallback(
    (key: string) => {
      if (examFinished || examFailed) return;
      if (answeringRef.current || selectedAnswer) return;
      answeringRef.current = true;

      setAnswersById((prev) => {
        if (prev[qId]) return prev;
        return { ...prev, [qId]: key };
      });

      // Hold the jump until the verdict lands, otherwise the colour never shows.
      // After a mistake there is no jump: the user looks at it and moves on.
      const scheduleAdvance = (correct: boolean | null) => {
        if (!autoAdvance || correct === false || nextOpen === null) return;
        // The verdict can land after the user has moved on: don't jump again.
        if (latest.current.navIndex !== navIndex) return;
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
          answeringRef.current = false;
          latest.current.goTo(nextOpen);
          timeoutRef.current = null;
        }, AUTO_ADVANCE_DELAY_MS);
      };

      if (attemptId && q) {
        setSendingCount((count) => count + 1);
        let verdict: boolean | null = null;
        submitAnswer(attemptId, q.id, key)
          .then(({ correct }) => {
            verdict = correct;
            setCorrectById((prev) => ({ ...prev, [qId]: correct }));
          })
          .catch((err: unknown) => {
            // Deadline passed — the server already closed the attempt.
            if (isAttemptExpiredError(err)) setIsTimeUp(true);
          })
          .finally(() => {
            setSendingCount((count) => count - 1);
            scheduleAdvance(verdict);
          });
      } else {
        scheduleAdvance(q ? key === q.correct_answer : null);
      }
    },
    [
      qId,
      examFinished,
      examFailed,
      selectedAnswer,
      navIndex,
      nextOpen,
      autoAdvance,
      attemptId,
      q,
      timeoutRef,
      setAnswersById,
      setCorrectById,
      setSendingCount,
      setIsTimeUp,
    ],
  );

  return { handleSelect };
}
