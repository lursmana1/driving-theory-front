"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { DayTestResult, PlanDay } from "@/lib/types/studyPlan";
import type { DayStatus } from "@/utills/helpers/studyPlanProgress";
import { examCtaPillBase } from "@/layoutComponents/Header/headerStyles";
import { LineIcon } from "@/components/Icon/LineIcon";
import { AdSlot } from "@/components/AdSlot/AdSlot";
import { PlanNextDay } from "./PlanNextDay";
import { PlanStreakChip } from "./PlanStreakChip";

type PlanDayDoneProps = {
  dayIndex: number;
  categoryId: number;
  newQuestions: number;
  test?: DayTestResult;
  /** The day's optional extra round, while it is not done. */
  extra: { count: number; onStart: () => void } | null;
  /** Signed in: older mistakes due in the trainer (0 hides the link). */
  trainerDue: number;
  /** The next day opens today too (the user is behind the plan's dates). */
  catchUp: boolean;
  nextDay: PlanDay | null;
  nextStatus: DayStatus | null;
  mistakesCount: number;
  /** Study days in a row with plan work (`planStreak`). */
  streak: number;
};

/** Top of a finished day: the result, what is optional, and the next day. */
export function PlanDayDone({
  dayIndex,
  categoryId,
  newQuestions,
  test,
  extra,
  trainerDue,
  catchUp,
  nextDay,
  nextStatus,
  mistakesCount,
  streak,
}: PlanDayDoneProps) {
  const t = useTranslations("StudyPlan");

  /** Today: start the next day now; otherwise when it opens (or nothing at the plan's end). */
  const renderNextDay = () => {
    if (nextStatus === "open") {
      return (
        <Link
          href={`/plan/day/${dayIndex + 1}`}
          className={`inline-flex h-11 w-full items-center justify-center gap-2 px-4 text-center text-sm sm:w-auto sm:px-6 ${examCtaPillBase}`}
        >
          {t("openNextDay")}
          <LineIcon name="arrowRight" className="h-4 w-4" />
        </Link>
      );
    }
    if (nextStatus === "locked") {
      return (
        <PlanNextDay
          nextDay={nextDay}
          categoryId={categoryId}
          mistakes={{ dayIndex, count: mistakesCount }}
        />
      );
    }
    return null;
  };

  return (
    <section className="space-y-4 rounded-panel border border-success bg-success-soft p-5 sm:p-6">
      <div className="flex items-center gap-4">
        <span
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-surface text-warning shadow-card"
          aria-hidden
        >
          <LineIcon name="trophy" className="h-7 w-7" />
        </span>
        <div>
          <p className="text-lg font-bold text-fg">
            {t("dayFinishedTitle", { n: dayIndex + 1 })}
          </p>
          <p className="text-sm text-fg-muted">
            {t("dayFinishedBody", { questions: newQuestions })}
            {test && ` · ${t("stepTest")}: ${test.correct}/${test.total}`}
          </p>
        </div>
      </div>
      <PlanStreakChip count={streak} />
      {extra && (
        <div className="flex flex-col gap-3 rounded-card border border-accent/40 bg-surface p-4 sm:flex-row sm:items-center">
          <p className="flex-1 text-sm text-fg">
            {t("extraNudge", { count: extra.count })}
          </p>
          <button
            type="button"
            onClick={extra.onStart}
            className={`h-11 shrink-0 px-5 text-sm ${examCtaPillBase}`}
          >
            {t("stepStart")}
          </button>
        </div>
      )}
      {/* Older mistakes live in the trainer: suggested here, never a step of the day. */}
      {trainerDue > 0 && (
        <p className="text-sm text-fg-muted">
          {t("trainerNudge", { count: trainerDue })}{" "}
          <Link
            href={`/practice?category=${categoryId}`}
            className="font-medium text-accent hover:underline"
          >
            {t("reviewOpen")} →
          </Link>
        </p>
      )}
      {catchUp && (
        <p className="text-sm text-fg-muted">{t("catchUpNextDay")}</p>
      )}
      {renderNextDay()}
      <AdSlot slot="plan" />
    </section>
  );
}
