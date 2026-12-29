"use client";

import { useTranslations } from "next-intl";
import type { SavedStudyPlan, StudyPlanPreview } from "@/lib/types/studyPlan";
import { planTopics } from "@/utills/helpers/planTopics";
import {
  extraTicketsDone,
  isDayDone,
  planCoverage,
} from "@/utills/helpers/studyPlanProgress";
import { PlanReadiness, useMockStreak } from "./PlanReadiness";
import { PlanTopics } from "./PlanTopics";

type PlanProgressProps = { plan: SavedStudyPlan; preview: StudyPlanPreview };

/** Everything about progress behind one row: days, tickets seen, exams passed in a row, finished topics. */
export function PlanProgress({ plan, preview }: PlanProgressProps) {
  const t = useTranslations("StudyPlan");
  const mockStreak = useMockStreak(plan.categoryId);
  const { days, optionalQuestions } = preview;
  const learned = planTopics(plan, days);

  return (
    <PlanReadiness
      streak={mockStreak}
      seen={planCoverage(plan, days)}
      total={preview.totalQuestions}
      daysDone={days.filter((day) => isDayDone(plan, day)).length}
      dayCount={days.length}
    >
      {optionalQuestions > 0 && (
        <p className="text-xs text-fg-subtle">
          {t("extraProgressBody", {
            done: extraTicketsDone(plan, days),
            total: optionalQuestions,
          })}
        </p>
      )}
      <PlanTopics finished={learned.finished} total={learned.all.length} />
    </PlanReadiness>
  );
}
