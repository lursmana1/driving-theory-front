"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ExamQuestion } from "@/lib/types/exam";
import type { DayTestResult } from "@/lib/types/studyPlan";
import { getExamRules } from "@/CONSTS/categories";
import {
  PLAN_TEST_FINISH_DELAY_MS,
  PLAN_TEST_NEXT_DELAY_MS,
  PLAN_TEST_SECONDS_PER_QUESTION,
} from "@/CONSTS/studyPlan";
import { nextOpenIndex } from "@/utills/helpers/examQuestionStates";
import { getExamReviewItems } from "@/utills/helpers/examReview";
import { dayTestAllowedMistakes } from "@/utills/helpers/studyPlanProgress";
import { usePracticeAnswers } from "./usePracticeAnswers";

/** New order for every try, so answers aren't remembered by position. */
function shuffled<T>(list: readonly T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

type PlanDayTestPhase = "intro" | "running" | "result" | "review";

type PlanDayTestOptions = {
  categoryId: number;
  questions: ExamQuestion[];
  /** Graded try + the ids answered wrong or left open. */
  onResult: (result: DayTestResult, wrongIds: number[]) => void;
  /** Whether the timed part runs (the day page guards Back meanwhile). */
  onRunningChange?: (running: boolean) => void;
};

/** A day test: everything its screens need. */
export type PlanDayTestSession = ReturnType<typeof usePlanDayTest>;

/**
 * Day test "like the exam": a timer (1 min per question), free navigation, no
 * explanations until the end. The answers are saved and graded when the test is
 * finished: by itself after the last open question or when time is up (open
 * questions then count as mistakes), or by the button once every question is
 * answered. Allowed mistakes: the category's exam ratio (dayTestAllowedMistakes).
 */
export function usePlanDayTest({
  categoryId,
  questions: initialQuestions,
  onResult,
  onRunningChange,
}: PlanDayTestOptions) {
  const { recordAnswer } = usePracticeAnswers();
  const [phase, setPhase] = useState<PlanDayTestPhase>("intro");
  const [questions, setQuestions] = useState(initialQuestions);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [deadline, setDeadline] = useState(0);
  const [now, setNow] = useState(0);
  /** Pending step after an answer: the next open question, or the end of the test. */
  const autoNextTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  const total = questions.length;
  const allowed = dayTestAllowedMistakes(total, getExamRules(categoryId));
  /** Undefined only for a test without questions. */
  const question: ExamQuestion | undefined = questions[index];
  const answeredCount = Object.keys(answers).length;

  /** Answered wrong or left open. */
  const wrongQuestions = useMemo(
    () => questions.filter((q) => answers[String(q.id)] !== q.correct_answer),
    [questions, answers],
  );
  const correct = total - wrongQuestions.length;
  const passed = wrongQuestions.length <= allowed;
  /** Answered wrong (unanswered ones have nothing to walk through). */
  const reviewItems = useMemo(
    () => getExamReviewItems(questions, answers, {}),
    [questions, answers],
  );

  const finish = useCallback(() => {
    if (phase !== "running") return;
    clearTimeout(autoNextTimer.current);
    for (const q of questions) {
      const picked = answers[String(q.id)];
      if (picked) void recordAnswer(Number(q.id), picked);
    }
    onResult(
      { correct, total, passed },
      wrongQuestions.map((q) => Number(q.id)),
    );
    setPhase("result");
    window.scrollTo({ top: 0 });
  }, [
    phase,
    questions,
    answers,
    wrongQuestions,
    recordAnswer,
    onResult,
    correct,
    total,
    passed,
  ]);

  const start = () => {
    clearTimeout(autoNextTimer.current);
    const at = Date.now();
    // Every try (also after leaving and coming back) gets a new order.
    setQuestions(shuffled(initialQuestions));
    setAnswers({});
    setIndex(0);
    setNow(at);
    setDeadline(at + total * PLAN_TEST_SECONDS_PER_QUESTION * 1000);
    setPhase("running");
  };

  useEffect(() => {
    onRunningChange?.(phase === "running");
  }, [phase, onRunningChange]);
  useEffect(() => () => onRunningChange?.(false), [onRunningChange]);

  // Latest `finish` for the timers (they run outside render).
  const finishRef = useRef(finish);
  useEffect(() => {
    finishRef.current = finish;
  }, [finish]);

  // Clock: one tick a second while running; time up finishes the test.
  useEffect(() => {
    if (phase !== "running") return;
    const timer = setInterval(() => {
      const at = Date.now();
      setNow(at);
      if (at >= deadline) finishRef.current();
    }, 1000);
    return () => clearInterval(timer);
  }, [phase, deadline]);

  const goTo = useCallback(
    (i: number) => {
      // Moving by hand cancels the pending step, so going back to check an answer doesn't end the test.
      clearTimeout(autoNextTimer.current);
      setIndex(Math.min(total - 1, Math.max(0, i)));
    },
    [total],
  );
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);

  // Pending auto-next must not fire after unmount.
  useEffect(() => () => clearTimeout(autoNextTimer.current), []);

  const pick = useCallback(
    (key: string) => {
      if (!question) return;
      const id = String(question.id);
      const first = !answers[id];
      const nextAnswers = { ...answers, [id]: key };
      setAnswers(nextAnswers);
      // First answer moves on to the next unanswered question; a changed
      // answer stays put.
      if (!first) return;
      clearTimeout(autoNextTimer.current);
      const nextOpen = nextOpenIndex(questions, nextAnswers, index);
      if (nextOpen === null) {
        autoNextTimer.current = setTimeout(
          () => finishRef.current(),
          PLAN_TEST_FINISH_DELAY_MS,
        );
        return;
      }
      autoNextTimer.current = setTimeout(
        () => setIndex(nextOpen),
        PLAN_TEST_NEXT_DELAY_MS,
      );
    },
    [question, answers, index, questions],
  );

  return {
    phase,
    questions,
    index,
    question,
    /** questionId → picked answer key. */
    answers,
    answeredCount,
    allAnswered: answeredCount === total,
    total,
    /** Mistakes the test forgives. */
    allowed,
    correct,
    passed,
    wrongQuestions,
    reviewItems,
    /** The test's whole time. */
    minutes: Math.ceil((total * PLAN_TEST_SECONDS_PER_QUESTION) / 60),
    secondsLeft: Math.ceil((deadline - now) / 1000),
    start,
    finish,
    pick,
    goTo,
    prev,
    next,
    openReview: () => setPhase("review"),
    closeReview: () => setPhase("result"),
  };
}
