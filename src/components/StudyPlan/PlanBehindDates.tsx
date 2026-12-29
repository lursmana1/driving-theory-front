"use client";

import { useLocale, useTranslations } from "next-intl";
import {
  PLAN_CATCH_UP_DAYS_PER_STUDY_DAY,
  STUDY_PLAN_SHIFT_MAX_DAYS,
} from "@/CONSTS/studyPlan";
import { outlinePillBase } from "@/layoutComponents/Header/headerStyles";
import type { SavedStudyPlan } from "@/lib/types/studyPlan";
import { plannedEndDay } from "@/utills/helpers/studyPlanProgress";
import { addPlanDays, formatPlanDayLong } from "./planDates";

type PlanBehindDatesProps = {
  plan: SavedStudyPlan;
  dayCount: number;
  /** Days "move the plan" shifts by (`daysToMove`). */
  moveBy: number;
  onMove: () => void;
};

/**
 * What a learner behind the plan's dates can do: catching up (up to `PLAN_CATCH_UP_DAYS_PER_STUDY_DAY` plan days a day)
 * keeps the end date by itself, "move the plan" shifts it, with a warning when that ends the plan after the exam. Past
 * the largest saved shift only catching up is offered.
 */
export function PlanBehindDates({
  plan,
  dayCount,
  moveBy,
  onMove,
}: PlanBehindDatesProps) {
  const t = useTranslations("StudyPlan");
  const locale = useLocale();
  const canMove = (plan.shift ?? 0) + moveBy <= STUDY_PLAN_SHIFT_MAX_DAYS;
  const end = plannedEndDay(plan, dayCount);
  const movedEnd = addPlanDays(end, moveBy);
  const examDate =
    plan.examDay && movedEnd > plan.examDay
      ? formatPlanDayLong(plan.examDay, locale)
      : null;

  return (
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
  );
}
