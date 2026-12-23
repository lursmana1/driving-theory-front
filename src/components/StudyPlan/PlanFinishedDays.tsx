"use client";

import { useTranslations } from "next-intl";
import type { PlanDay } from "@/lib/types/studyPlan";
import { PlanDayRow } from "./PlanDayRow";
import { PlanFold } from "./PlanFold";
import { usePlanDateFormat } from "./planLabels";

type PlanFinishedDaysProps = {
  days: readonly PlanDay[];
  /** Study day each was finished on. */
  dateOf: (day: PlanDay) => string;
  /** Tickets of a day's optional round still waiting. */
  extraLeftOf: (day: PlanDay) => number;
};

/** What is behind, folded to one line; a row opens its day again. */
export function PlanFinishedDays({
  days,
  dateOf,
  extraLeftOf,
}: PlanFinishedDaysProps) {
  const t = useTranslations("StudyPlan");
  const formatDay = usePlanDateFormat();
  if (days.length === 0) return null;
  return (
    <PlanFold title={t("finishedDays")} count={String(days.length)}>
      <ol className="divide-y divide-line">
        {days.map((day) => (
          <li key={day.index}>
            <PlanDayRow
              day={day}
              date={formatDay(dateOf(day))}
              done
              extraLeft={extraLeftOf(day)}
            />
          </li>
        ))}
      </ol>
    </PlanFold>
  );
}
