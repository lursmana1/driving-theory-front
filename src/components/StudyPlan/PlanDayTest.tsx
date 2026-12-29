"use client";

import { useEffect, useMemo, useRef } from "react";
import { useTranslations } from "next-intl";
import type { ExamQuestion } from "@/lib/types/exam";
import {
  PLAN_TEST_IMAGE_SLOT,
  PLAN_TEST_LOW_TIME_SECONDS,
} from "@/CONSTS/studyPlan";
import type { DayTestResult } from "@/lib/types/studyPlan";
import { getAnswers } from "@/utills/helpers/getAnswers";
import { formatExamDuration } from "@/utills/helpers/formatExamDuration";
import useAnswerKeyboard from "@/utills/helpers/hooks/useAnswerKeyboard";
import useArrowNavigation from "@/utills/helpers/hooks/useArrowNavigation";
import { useCenterCurrentItem } from "@/utills/helpers/hooks/useCenterCurrentItem";
import type { PlanRepeatAdvice } from "@/utills/helpers/hooks/usePlanDayRun";
import { usePlanDayTest } from "@/utills/helpers/hooks/usePlanDayTest";
import QuestionImage from "@/components/QuestionImage/QuestionImage";
import ExamAnswerButtons from "@/components/ExamQuiz/ExamAnswerButtons";
import ExamReview from "@/components/ExamQuiz/ExamReview";
import ExamImagePreloader from "@/components/ExamQuiz/ExamImagePreloader";
import { examCtaPillBase } from "@/layoutComponents/Header/headerStyles";
import { LineIcon } from "@/components/Icon/LineIcon";
import { PlanDayTestResult } from "./PlanDayTestResult";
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

/**
 * The website's look of the day test (`usePlanDayTest` has its rules): what waits, the running test with question
 * dots, the result. Only a passed try closes the day; a failed one sends the user to the day's mistakes, and every
 * try comes in a new order.
 */
export function PlanDayTest({
  categoryId,
  questions: dayQuestions,
  onResult,
  onBack,
  onRunningChange,
  onFixMistakes,
  repeatFor,
}: PlanDayTestProps) {
  const t = useTranslations("StudyPlan");
  const {
    phase,
    questions,
    index,
    question,
    answers,
    answeredCount,
    allAnswered,
    total,
    allowed,
    correct,
    wrongQuestions,
    reviewItems,
    minutes,
    secondsLeft,
    start,
    finish,
    pick,
    goTo,
    prev,
    next,
    openReview,
    closeReview,
  } = usePlanDayTest({
    categoryId,
    questions: dayQuestions,
    onResult,
    onRunningChange,
  });

  // Only while answering; the review has its own arrows.
  useArrowNavigation(
    phase === "running" ? prev : undefined,
    phase === "running" ? next : undefined,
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
          <PlanStat value={minutes} label={t("testMinutes")} />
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
        <ExamReview items={reviewItems} onDone={closeReview} />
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
        onReview={openReview}
        onRetry={start}
        onFixMistakes={onFixMistakes}
        repeat={repeatFor(wrongQuestions)}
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
