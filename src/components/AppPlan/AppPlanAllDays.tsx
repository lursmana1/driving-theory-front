import { useLocale, useTranslations } from "next-intl";
import { PlanProgress } from "@/components/StudyPlan/PlanProgress";
import { PlanSaveNotice } from "@/components/StudyPlan/PlanSaveNotice";
import {
  daysBetween,
  formatPlanDayLong,
} from "@/components/StudyPlan/planDates";
import type { StudyPlanPreview } from "@/lib/types/studyPlan";
import { useStudyPlan } from "@/utills/helpers/hooks/useStudyPlan";
import type { PlanDayView } from "@/utills/helpers/planDayView";
import {
  dayStatus,
  isDayDone,
  type DayStatus,
} from "@/utills/helpers/studyPlanProgress";
import { AppPlanDayTile } from "./AppPlanDayTile";

const TILE = {
  done: "bg-success text-on-accent",
  open: "bg-accent text-on-accent",
  locked: "bg-surface-strong text-fg-muted",
} satisfies Record<DayStatus, string>;

type AppPlanAllDaysProps = {
  view: PlanDayView;
  preview: StudyPlanPreview;
  onDay: (index: number) => void;
  onNewPlan: () => void;
};

/** The sheet over the plan: all its days at once, the progress, where it is kept, a new plan. */
export function AppPlanAllDays({
  view,
  preview,
  onDay,
  onNewPlan,
}: AppPlanAllDaysProps) {
  const t = useTranslations("StudyPlan");
  const tApp = useTranslations("AppPlan");
  const locale = useLocale();
  const { mode, offline, saveFailed } = useStudyPlan();
  const { plan, days, index, today } = view;
  const { examDay } = plan;
  const done = days.filter((day) => isDayDone(plan, day)).length;

  return (
    <>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <h2 className="px-4 text-lg font-bold">
          {t("daysDone", { done, total: days.length })}
        </h2>
        {examDay && examDay >= today && (
          <p className="px-4 text-sm text-fg-muted">
            {t("examCountdown", {
              days: daysBetween(today, examDay),
              date: formatPlanDayLong(examDay, locale),
            })}
          </p>
        )}
        {/* The padding leaves room for the ring of the day on the screen. */}
        <div className="grid grid-cols-7 gap-2 px-4 pt-3 pb-4">
          {days.map((day) => {
            const status = dayStatus(plan, days, day.index, today);
            return (
              <AppPlanDayTile
                key={day.index}
                index={day.index}
                status={status}
                isShown={day.index === index}
                className={`ring-fg ring-offset-surface ${TILE[status]}`}
                onOpen={() => onDay(day.index)}
              />
            );
          })}
        </div>
        <PlanProgress plan={plan} preview={preview} />
      </div>
      <div className="shrink-0 space-y-3 px-4 pt-3 pb-safe-sheet">
        <PlanSaveNotice
          mode={mode}
          offline={offline}
          saveFailed={saveFailed}
          guestNote={tApp("savedOnPhone")}
        />
        <button
          type="button"
          onClick={onNewPlan}
          className="h-12 w-full rounded-control bg-surface-strong font-semibold active:scale-98"
        >
          {t("newPlan")}
        </button>
      </div>
    </>
  );
}
