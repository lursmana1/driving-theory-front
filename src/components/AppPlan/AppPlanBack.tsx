"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AppRow } from "@/components/AppParts/AppRow";
import { PlanBehindDates } from "@/components/StudyPlan/PlanBehindDates";
import BottomSheet from "@/components/ui/BottomSheet";
import { useStudyPlan } from "@/utills/helpers/hooks/useStudyPlan";
import { lastOpenMistakes } from "@/utills/helpers/planAdvice";
import type { PlanDayView } from "@/utills/helpers/planDayView";
import { daysBehind, daysToMove } from "@/utills/helpers/studyPlanProgress";

type AppPlanBackProps = {
  view: PlanDayView;
  onMistakes: (day: number) => void;
};

/** Back after missed days: the last mistakes as a warm-up, and what to do about the plan's dates. */
export function AppPlanBack({ view, onMistakes }: AppPlanBackProps) {
  const t = useTranslations("StudyPlan");
  const tClose = useTranslations("AppTickets")("close");
  const { movePlan } = useStudyPlan();
  const [datesOpen, setDatesOpen] = useState(false);
  const { plan, days, index, today } = view;
  const warmUp = lastOpenMistakes(plan, index);
  const moveBy = daysToMove(plan, days, today);

  const move = () => {
    setDatesOpen(false);
    movePlan(moveBy);
  };

  return (
    <div className="divide-y divide-line border-b border-line">
      {warmUp && (
        <AppRow
          label={t("backFixMistakes", { count: warmUp.count })}
          onClick={() => onMistakes(warmUp.dayIndex)}
        />
      )}
      <AppRow
        label={t("planDates")}
        value={t("daysLate", { count: daysBehind(plan, days, today) })}
        onClick={() => setDatesOpen(true)}
        opensSheet
      />
      <BottomSheet
        open={datesOpen}
        onClose={() => setDatesOpen(false)}
        label={t("planDates")}
        closeLabel={tClose}
        dimmed
      >
        <h2 className="px-4 text-lg font-bold">{t("planDates")}</h2>
        <div className="overflow-y-auto overscroll-contain pb-safe-sheet">
          <PlanBehindDates
            plan={plan}
            dayCount={days.length}
            moveBy={moveBy}
            onMove={move}
          />
        </div>
      </BottomSheet>
    </div>
  );
}
