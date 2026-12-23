"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import type { ExamQuestion } from "@/lib/types/exam";
import { getExamRules } from "@/CONSTS/categories";
import {
  PLAN_TEST_FINISH_DELAY_MS,
  PLAN_TEST_IMAGE_SLOT,
  PLAN_TEST_LOW_TIME_SECONDS,
  PLAN_TEST_NEXT_DELAY_MS,
  PLAN_TEST_SECONDS_PER_QUESTION,
} from "@/CONSTS/studyPlan";
import type { DayTestResult } from "@/lib/types/studyPlan";
import { nextOpenIndex } from "@/utills/helpers/examQuestionStates";
import { getAnswers } from "@/utills/helpers/getAnswers";
import { formatExamDuration } from "@/utills/helpers/formatExamDuration";
import { usePracticeAnswers } from "@/utills/helpers/hooks/usePracticeAnswers";
import useAnswerKeyboard from "@/utills/helpers/hooks/useAnswerKeyboard";
import useArrowNavigation from "@/utills/helpers/hooks/useArrowNavigation";
import { useCenterCurrentItem } from "@/utills/helpers/hooks/useCenterCurrentItem";
import { dayTestAllowedMistakes } from "@/utills/helpers/studyPlanProgress";
import { getExamReviewItems } from "@/utills/helpers/examReview";
import QuestionImage from "@/components/QuestionImage/QuestionImage";
import ExamAnswerButtons from "@/components/ExamQuiz/ExamAnswerButtons";
import ExamReview from "@/components/ExamQuiz/ExamReview";
import ExamImagePreloader from "@/components/ExamQuiz/ExamImagePreloader";
import { examCtaPillBase } from "@/layoutComponents/Header/headerStyles";
import { LineIcon } from "@/components/Icon/LineIcon";
import { PlanDayTestResult, type PlanRepeatAdvice } from "./PlanDayTestResult";
import { PlanProgressBar, PlanStat } from "./PlanPrimitives";

type PlanDayTestProps = {
  categoryId: number;
  questions: ExamQuestion[];
  /** Graded try + the ids answered wrong or left open. */
  onResult: (result: DayTestResult, wrongIds: number[]) => void;
  onBack: () => void;
  /** Whether the timed part runs (the day page guards Back meanwhile). */
  onRunningChange?: (running: boolean) => void;
  /** Opens the day's mistakes round (after a failed try). */
  onFixMistakes: () => void;
  /** The lesson to repeat after a failed try, from the tickets missed in it. */
  repeatFor: (wrong: ExamQuestion[]) => PlanRepeatAdvice;
};

/** New order for every try, so answers aren't remembered by position. */
function shuffled<T>(list: readonly T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

type Phase = "intro" | "running" | "result" | "review";

/**
 * Day test "like the exam": a timer (1 min per question), free navigation
 * (dots, back/next, change an answer), no explanations until the end. The
 * answers are saved and graded when the test is finished: by itself after the
 * last open question or when time is up (open questions then count as
 * mistakes), or by the button once every question is answered. Allowed
 * mistakes: the category's exam ratio (dayTestAllowedMistakes). Only a passed
 * try closes the day; a failed one sends the user to the day's mistakes, and
 * every try comes in a new order.
 */
export function PlanDayTest({
  categoryId,
  questions: initialQuestions,
  onResult,
  onBack,
  onRunningChange,
  onFixMistakes,
  repeatFor,
}: PlanDayTestProps) {
  const t = useTranslations("StudyPlan");
  const { recordAnswer } = usePracticeAnswers();
  const [phase, setPhase] = useState<Phase>("intro");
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
  const question = questions[index];
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === total;

  const correct = useMemo(
    () =>
      questions.filter((q) => answers[String(q.id)] === q.correct_answer)
        .length,
    [questions, answers],
  );
  const mistakes = total - correct;
  const passed = mistakes <= allowed;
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
    const wrongIds = questions
      .filter((q) => answers[String(q.id)] !== q.correct_answer)
      .map((q) => Number(q.id));
    onResult({ correct, total, passed }, wrongIds);
    setPhase("result");
    window.scrollTo({ top: 0 });
  }, [
    phase,
    questions,
    answers,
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
  const secondsLeft = Math.ceil((deadline - now) / 1000);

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
  // Only while answering; the review has its own arrows.
  useArrowNavigation(
    phase === "running" ? prev : undefined,
    phase === "running" ? next : undefined,
  );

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

  const answerOptions = useMemo(
    () => (question ? getAnswers(question) : []),
    [question],
  );
  useAnswerKeyboard(phase !== "running" || !question, answerOptions, pick);

  // The start button is gone once the test runs: focus lands on the first question.
  const questionRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (phase === "running")
      questionRef.current?.focus({ preventScroll: true });
  }, [phase]);

  // Phones: the question dots are one scrollable row; keep the current one in view.
  const navRef = useCenterCurrentItem(`${phase}:${index}`);

  if (phase === "intro") {
    return (
      <div className="space-y-5 rounded-panel border border-line bg-surface p-5 text-center shadow-card sm:p-7">
        <div className="grid grid-cols-3 gap-2">
          <PlanStat value={total} label={t("questionsUnit")} />
          <PlanStat
            value={Math.ceil((total * PLAN_TEST_SECONDS_PER_QUESTION) / 60)}
            label={t("testMinutes")}
          />
          <PlanStat value={allowed} label={t("testMistakesUnit")} />
        </div>
        <p className="text-sm text-fg-muted">{t("testIntro")}</p>
        <button
          type="button"
          onClick={start}
          className={`h-12 w-full px-8 text-base shadow-raised sm:w-auto ${examCtaPillBase}`}
        >
          {t("testStart")}
        </button>
      </div>
    );
  }

  if (phase === "review") {
    return (
      <div className="flex flex-col overflow-hidden rounded-card shadow-card">
        <ExamReview items={reviewItems} onDone={() => setPhase("result")} />
      </div>
    );
  }

  if (phase === "result") {
    return (
      <PlanDayTestResult
        correct={correct}
        total={total}
        allowed={allowed}
        reviewCount={reviewItems.length}
        onReview={() => setPhase("review")}
        onRetry={start}
        onFixMistakes={onFixMistakes}
        repeat={repeatFor(
          questions.filter((q) => answers[String(q.id)] !== q.correct_answer),
        )}
        onBack={onBack}
      />
    );
  }

  if (!question) return null;
  const id = String(question.id);
  const hasImage = !!question.hasImg && !!question.img;
  const lowTime = secondsLeft <= PLAN_TEST_LOW_TIME_SECONDS;
  const navButton =
    "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-control border border-line text-fg-muted hover:bg-surface-muted disabled:opacity-30";

  // Everything used on each question sits above it, so nothing moves when the
  // next one (with or without a picture, with a longer text) comes in.
  return (
    <div className="relative space-y-3">
      <ExamImagePreloader questions={questions} currentIndex={index} />
      <div className="space-y-2 rounded-card border border-line bg-surface px-3 py-2 shadow-card sm:px-4">
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          <button
            type="button"
            onClick={prev}
            disabled={index === 0}
            aria-label={t("testPrev")}
            className={navButton}
          >
            <LineIcon name="arrowLeft" className="h-4 w-4" />
          </button>
          <span
            role="timer"
            className={`inline-flex shrink-0 items-center gap-1.5 font-mono text-base font-bold tabular-nums ${lowTime ? "text-danger" : "text-fg"}`}
            aria-label={t("testTimeLeft")}
          >
            <LineIcon name="timer" className="h-5 w-5" />
            {formatExamDuration(secondsLeft)}
          </span>
          {/* Said once, when the last minute starts. */}
          <span className="sr-only" aria-live="assertive">
            {lowTime ? t("testLowTime") : ""}
          </span>
          <PlanProgressBar
            value={answeredCount}
            max={total}
            className="hidden h-1.5 flex-1 sm:block"
            label={t("progressAnswered", { n: answeredCount, total })}
          />
          <span className="shrink-0 text-xs tabular-nums text-fg-subtle">
            {t("questionOf", { n: index + 1, total })}
          </span>
          <button
            type="button"
            onClick={next}
            disabled={index >= total - 1}
            aria-label={t("testNext")}
            className={navButton}
          >
            <LineIcon name="arrowRight" className="h-4 w-4" />
          </button>
        </div>
        <nav
          ref={navRef}
          aria-label={t("testNavigator")}
          className="scrollbar-thin -mx-1 flex gap-1.5 overflow-x-auto px-1 py-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
        >
          {questions.map((q, i) => {
            const done = !!answers[String(q.id)];
            const current = i === index;
            return (
              <button
                key={String(q.id)}
                type="button"
                onClick={() => goTo(i)}
                aria-label={t("questionOf", { n: i + 1, total })}
                aria-current={current ? "step" : undefined}
                className={`h-11 min-w-11 shrink-0 sm:h-9 sm:min-w-9 rounded-control-sm px-1 text-xs font-semibold tabular-nums transition-colors ${
                  current
                    ? "bg-accent text-on-accent"
                    : done
                      ? "bg-accent-soft text-fg"
                      : "border border-line bg-surface text-fg-subtle hover:bg-surface-muted"
                }`}
              >
                {i + 1}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="overflow-hidden rounded-card bg-stage shadow-card">
        <div className="px-3 pt-3 sm:px-4">
          {hasImage && question.img && (
            <div
              className={`mb-3 flex items-center justify-center ${PLAN_TEST_IMAGE_SLOT}`}
            >
              <QuestionImage
                key={id}
                src={question.img}
                alt={question.question || ""}
                className="max-h-full"
                priority
              />
            </div>
          )}
          <p
            ref={questionRef}
            tabIndex={-1}
            className="mb-3 min-h-28 rounded-card border border-stage-line bg-stage-deep/60 p-3 font-medium text-stage-fg outline-none sm:p-4"
          >
            {question.question}
          </p>
        </div>
        <ExamAnswerButtons
          answers={answerOptions}
          selectedAnswer={answers[id] ?? null}
          onSelect={pick}
        />
      </div>
      {/* For a learner who went back to check an answer: the test no longer ends by itself then. Hidden before,
          so nobody ends it by accident with open questions, which count as mistakes. */}
      {allAnswered && (
        <button
          type="button"
          onClick={finish}
          className={`h-11 w-full px-6 text-sm ${examCtaPillBase}`}
        >
          {t("testFinish")}
        </button>
      )}
    </div>
  );
}
