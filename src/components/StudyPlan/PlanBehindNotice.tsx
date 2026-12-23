"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { SavedStudyPlan } from "@/lib/types/studyPlan";
import { PLAN_CATCH_UP_DAYS_PER_STUDY_DAY } from "@/CONSTS/studyPlan";
import { lastOpenMistakes } from "@/utills/helpers/planAdvice";
import { plannedEndDay } from "@/utills/helpers/studyPlanProgress";
import { outlinePillBase } from "@/layoutComponents/Header/headerStyles";
import { LineIcon } from "@/components/Icon/LineIcon";
import { addPlanDays, formatPlanDayLong } from "./planDates";
import { PlanFold, PlanFoldCard } from "./PlanFold";

type PlanBehindNoticeProps = {
  plan: SavedStudyPlan;
  dayCount: number;
  /** The first unfinished day. */
  currentIndex: number;
  /** Days behind the plan's dates (> 0). */
  behind: number;
  /** Days "move the plan" shifts by (`daysToMove`). */
  moveBy: number;
  /** False past the largest saved shift: only catching up is offered. */
  canMove: boolean;
  onMove: () => void;
};

/**
 * Back after missed days: a welcome and the one thing to do first (their last
 * open mistakes as a warm-up), not a reproach. The dates are folded below:
 * catching up (up to `PLAN_CATCH_UP_DAYS_PER_STUDY_DAY` plan days a day) keeps
 * the end date by itself, "move the plan" shifts it, with a warning when that
 * ends the plan after the exam.
 */
export function PlanBehindNotice({
  plan,
  dayCount,
  currentIndex,
  behind,
  moveBy,
  canMove,
  onMove,
}: PlanBehindNoticeProps) {
  const t = useTranslations("StudyPlan");
  const locale = useLocale();
  const end = plannedEndDay(plan, dayCount);
  const movedEnd = addPlanDays(end, moveBy);
  const examDate =
    plan.examDay && movedEnd > plan.examDay
      ? formatPlanDayLong(plan.examDay, locale)
      : null;
  const warmUp = lastOpenMistakes(plan, currentIndex);

  return (
    <section aria-labelledby="plan-behind-title">
      <PlanFoldCard>
        <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h2 id="plan-behind-title" className="text-lg font-bold text-fg">
              {t("backTitle")}
            </h2>
            <p className="text-sm text-fg-muted">
              {t(warmUp ? "backWarmUp" : "backContinue", {
                n: currentIndex + 1,
              })}
            </p>
          </div>
          {warmUp && (
            <Link
              href={`/plan/day/${warmUp.dayIndex}?step=mistakes`}
              className={`h-11 w-full shrink-0 gap-2 px-4 text-sm sm:w-auto ${outlinePillBase}`}
            >
              <LineIcon name="repeat" className="h-4 w-4 shrink-0" />
              <span className="text-center text-balance">
                {t("backFixMistakes", { count: warmUp.count })}
              </span>
            </Link>
          )}
        </div>
        <PlanFold
          title={t("planDates")}
          count={t("daysLate", { count: behind })}
        >
          <div className="space-y-3 p-4 text-sm text-fg-muted">
            <p>
              {t("behindCatchUp", {
                perDay: PLAN_CATCH_UP_DAYS_PER_STUDY_DAY,
                date: formatPlanDayLong(end, locale),
              })}
            </p>
            {canMove && (
              <>
                <p>
                  {t("behindMove", {
                    count: moveBy,
                    date: formatPlanDayLong(movedEnd, locale),
                  })}
                </p>
                {examDate && (
                  <p className="font-medium text-warning-strong">
                    {t("behindExamWarning", { date: examDate })}
                  </p>
                )}
                <button
                  type="button"
                  onClick={onMove}
                  className={`h-11 w-full px-5 text-sm sm:w-auto ${outlinePillBase}`}
                >
                  {t("behindMoveButton")}
                </button>
              </>
            )}
          </div>
        </PlanFold>
      </PlanFoldCard>
    </section>
  );
}
