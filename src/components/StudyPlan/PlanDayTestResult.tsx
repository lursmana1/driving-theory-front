"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { PLAN_TEST_REPEAT_LESSONS_SHARE } from "@/CONSTS/studyPlan";
import {
  examCtaPillBase,
  outlinePillBase,
} from "@/layoutComponents/Header/headerStyles";
import { LineIcon } from "@/components/Icon/LineIcon";

type PlanDayTestResultProps = {
  correct: number;
  total: number;
  /** Mistakes the test forgives. */
  allowed: number;
  /** Questions answered wrong; unanswered ones have nothing to look through. */
  reviewCount: number;
  onReview: () => void;
  onRetry: () => void;
  onFixMistakes: () => void;
  onRepeatLessons: () => void;
  onBack: () => void;
};

type Action = { label: string; onClick: () => void };

/** The graded day test and what to do next: the first button is the advised one, never more than three. */
export function PlanDayTestResult({
  correct,
  total,
  allowed,
  reviewCount,
  onReview,
  onRetry,
  onFixMistakes,
  onRepeatLessons,
  onBack,
}: PlanDayTestResultProps) {
  const t = useTranslations("StudyPlan");
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  const mistakes = total - correct;
  const passed = mistakes <= allowed;
  const tooMany = mistakes > total * PLAN_TEST_REPEAT_LESSONS_SHARE;

  /** Passed: on to the day. Failed: the lessons or the mistakes first, then another try. */
  const actions = (): Action[] => {
    if (passed) {
      const toDay = { label: t("testBack"), onClick: onBack };
      const review = {
        label: `${t("testReview")} (${reviewCount})`,
        onClick: onReview,
      };
      return reviewCount > 0 ? [toDay, review] : [toDay];
    }
    const fix = { label: t("fixDayMistakes"), onClick: onFixMistakes };
    const retry = { label: t("testRetry"), onClick: onRetry };
    return tooMany
      ? [{ label: t("repeatLessons"), onClick: onRepeatLessons }, fix, retry]
      : [fix, retry];
  };

  const advice = tooMany ? t("testFailedRepeat") : t("testFailedFix");

  return (
    <div className="space-y-4 rounded-panel border border-line bg-surface p-5 text-center shadow-card sm:p-7">
      <span
        aria-hidden
        className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full ${
          passed
            ? "bg-success-soft text-success-strong"
            : "bg-danger-soft text-danger"
        }`}
      >
        <LineIcon
          name={passed ? "check" : "x"}
          className="h-7 w-7"
          strokeWidth={3}
        />
      </span>
      <h2 ref={headingRef} tabIndex={-1} className="space-y-4 outline-none">
        <span className="block text-3xl font-bold tabular-nums text-fg">
          {correct}
          <span className="text-lg font-medium text-fg-subtle">/{total}</span>
        </span>
        <span
          className={`block text-sm font-semibold ${passed ? "text-success-strong" : "text-danger"}`}
        >
          {passed ? t("testPassed") : t("testFailed")}
          {" · "}
          {t("testMistakesLine", { mistakes, allowed })}
        </span>
      </h2>
      {!passed && (
        <p className="text-sm text-fg-muted">
          {t("testNeeded", { need: total - allowed, total })} {advice}
        </p>
      )}
      <div className="flex flex-col flex-wrap justify-center gap-2 pt-1 sm:flex-row">
        {actions().map(({ label, onClick }, i) => (
          <button
            key={label}
            type="button"
            onClick={onClick}
            className={`h-11 px-6 text-sm ${i === 0 ? examCtaPillBase : outlinePillBase}`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
