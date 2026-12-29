"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { SavedStudyPlan } from "@/lib/types/studyPlan";
import { lastOpenMistakes } from "@/utills/helpers/planAdvice";
import { outlinePillBase } from "@/layoutComponents/Header/headerStyles";
import { LineIcon } from "@/components/Icon/LineIcon";
import { PlanBehindDates } from "./PlanBehindDates";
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
  onMove: () => void;
};

/**
 * Back after missed days: a welcome and the one thing to do first (their last
 * open mistakes as a warm-up), not a reproach. The dates are folded below
 * (`PlanBehindDates`).
 */
export function PlanBehindNotice({
  plan,
  dayCount,
  currentIndex,
  behind,
  moveBy,
  onMove,
}: PlanBehindNoticeProps) {
  const t = useTranslations("StudyPlan");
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
          <PlanBehindDates
            plan={plan}
            dayCount={dayCount}
            moveBy={moveBy}
            onMove={onMove}
          />
        </PlanFold>
      </PlanFoldCard>
    </section>
  );
}
