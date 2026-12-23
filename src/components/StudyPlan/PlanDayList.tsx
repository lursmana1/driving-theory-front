"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import type { PlanDay } from "@/lib/types/studyPlan";
import { dayRange, planDayGroups } from "@/utills/helpers/planDayGroups";
import { LineIcon } from "@/components/Icon/LineIcon";
import { PlanDayRow, PlanRow, type PlanDayState } from "./PlanDayRow";
import { PlanFold, PlanFoldCard } from "./PlanFold";
import { usePlanDateFormat } from "./planLabels";

type PlanDayListProps = {
  /** Today (while it is open) and the days ahead, in order. */
  days: readonly PlanDay[];
  /** Today or closed until its turn; without it the list is a preview (picker). */
  stateOf?: (day: PlanDay) => PlanDayState;
  /** Label of a day's date; falls back to its planned date. */
  dateLabel?: (day: PlanDay) => string | null;
  /** The booked exam (`YYYY-MM-DD`), shown at the end of the road. */
  examDay?: string | null;
  /** What is behind (`PlanFinishedDays`), above the days ahead. */
  children?: ReactNode;
};

/** The road: what is behind, today, the next days, the rest folded, and the exam it leads to. */
export function PlanDayList({
  days,
  stateOf,
  dateLabel,
  examDay,
  children,
}: PlanDayListProps) {
  const t = useTranslations("StudyPlan");
  const formatDay = usePlanDateFormat();
  const { next, later } = planDayGroups(days);
  const renderDays = (group: readonly PlanDay[]) => (
    <ol className="divide-y divide-line">
      {group.map((day) => (
        <li key={day.index}>
          <PlanDayRow
            day={day}
            date={dateLabel ? dateLabel(day) : formatDay(day.date)}
            state={stateOf ? stateOf(day) : "preview"}
          />
        </li>
      ))}
    </ol>
  );

  return (
    <PlanFoldCard>
      {children}
      {next.length > 0 && renderDays(next)}
      {later.length > 0 && (
        <PlanFold title={t("laterDays")} count={dayRange(later)}>
          {renderDays(later)}
        </PlanFold>
      )}
      <PlanRow
        marker={<LineIcon name="flag" className="h-5 w-5 text-accent" />}
        end={examDay ? formatDay(examDay) : t("roadExamAfter")}
      >
        <p className="text-base font-bold text-fg">{t("roadExam")}</p>
      </PlanRow>
    </PlanFoldCard>
  );
}
