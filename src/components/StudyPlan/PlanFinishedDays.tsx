"use client";

import { useTranslations } from "next-intl";
import type { PlanDay } from "@/lib/types/studyPlan";
import { dayRange, finishedDayGroups } from "@/utills/helpers/planDayGroups";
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

/** What is behind, inside a `PlanFoldCard`: the last finished day in one tap, earlier ones folded above it. A row opens its day. */
export function PlanFinishedDays({
  days,
  dateOf,
  extraLeftOf,
}: PlanFinishedDaysProps) {
  const t = useTranslations("StudyPlan");
  const formatDay = usePlanDateFormat();
  const { earlier, last } = finishedDayGroups(days);
  const renderDays = (group: readonly PlanDay[]) => (
    <ol className="divide-y divide-line">
      {group.map((day) => (
        <li key={day.index}>
          <PlanDayRow
            day={day}
            date={formatDay(dateOf(day))}
            state="done"
            extraLeft={extraLeftOf(day)}
          />
        </li>
      ))}
    </ol>
  );

  return (
    <>
      {earlier.length > 0 && (
        <PlanFold title={t("finishedDays")} count={dayRange(earlier)}>
          {renderDays(earlier)}
        </PlanFold>
      )}
      {last.length > 0 && renderDays(last)}
    </>
  );
}
