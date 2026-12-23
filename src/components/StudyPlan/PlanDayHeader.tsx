"use client";

import { useTranslations } from "next-intl";
import { PlanBackButton, PlanProgressBar } from "./PlanPrimitives";
import { usePlanDateFormat } from "./planLabels";

type PlanDayHeaderProps = {
  index: number;
  dayCount: number;
  /** `YYYY-MM-DD` of this day in the user's plan. */
  date: string;
  requiredDone: number;
  requiredTotal: number;
  /** Estimated length, said until the first step is done. */
  minutes?: number;
};

/** Back link, date, "Day n / total" and the required-steps bar. */
export function PlanDayHeader({
  index,
  dayCount,
  date,
  requiredDone,
  requiredTotal,
  minutes,
}: PlanDayHeaderProps) {
  const t = useTranslations("StudyPlan");
  const formatDay = usePlanDateFormat();
  const stepsDone = t("stepsDone", {
    done: requiredDone,
    total: requiredTotal,
  });
  const note =
    requiredDone === 0 && minutes
      ? t("tomorrowLength", { minutes })
      : stepsDone;

  return (
    <div className="space-y-2">
      <PlanBackButton href="/plan">{t("backToPlan")}</PlanBackButton>
      <div>
        <p className="text-sm text-fg-subtle">{formatDay(date)}</p>
        <h1 className="text-2xl font-bold text-fg sm:text-3xl">
          {t("dayOfTotal", { n: index + 1, total: dayCount })}
        </h1>
      </div>
      {requiredTotal > 0 && (
        <div>
          <PlanProgressBar
            value={requiredDone}
            max={requiredTotal}
            tone="success"
            className="h-2"
            label={stepsDone}
          />
          <p className="mt-1.5 text-xs text-fg-subtle">{note}</p>
        </div>
      )}
    </div>
  );
}
