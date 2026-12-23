"use client";

import { useTranslations } from "next-intl";
import { PlanBackButton } from "./PlanPrimitives";
import { PlanRoad } from "./PlanRoad";
import { usePlanDateFormat } from "./planLabels";

type PlanDayHeaderProps = {
  index: number;
  dayCount: number;
  /** `YYYY-MM-DD` of this day in the user's plan. */
  date: string;
  doneSteps: number;
  totalSteps: number;
  /** Estimated length, said until the first step is done. */
  minutes?: number;
};

/** Back link, "Day n / total" with its date, and the day's road: one dash per step that counts (`dayStepProgress`). */
export function PlanDayHeader({
  index,
  dayCount,
  date,
  doneSteps,
  totalSteps,
  minutes,
}: PlanDayHeaderProps) {
  const t = useTranslations("StudyPlan");
  const formatDay = usePlanDateFormat();
  const stepsDone = t("stepsDone", {
    done: doneSteps,
    total: totalSteps,
  });
  const note =
    doneSteps === 0 && minutes ? t("tomorrowLength", { minutes }) : stepsDone;

  return (
    <div className="space-y-3">
      <PlanBackButton href="/plan">{t("backToPlan")}</PlanBackButton>
      <div className="flex items-baseline justify-between gap-4">
        <h1 className="text-3xl font-bold tabular-nums text-fg sm:text-4xl">
          {t("dayLabel", { n: index + 1 })}
          <span className="text-xl font-medium text-fg-subtle sm:text-2xl">
            {" "}
            / {dayCount}
          </span>
        </h1>
        <p className="text-sm text-fg-subtle">{formatDay(date)}</p>
      </div>
      <div className="space-y-2">
        <PlanRoad
          done={doneSteps}
          total={totalSteps}
          tone="success"
          label={stepsDone}
        />
        <p className="text-sm text-fg-subtle">{note}</p>
      </div>
    </div>
  );
}
