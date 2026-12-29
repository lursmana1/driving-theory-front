"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { getPlanPreview } from "@/api/studyPlans";
import { AppMessage } from "@/components/AppParts/AppMessage";
import type { SavedStudyPlan, StudyPlanPreview } from "@/lib/types/studyPlan";
import { usePlanDayRun } from "@/utills/helpers/hooks/usePlanDayRun";
import { usePlanRequest } from "@/utills/helpers/hooks/usePlanRequest";
import { usePlanStepParam } from "@/utills/helpers/hooks/usePlanStepParam";
import { useStudyDay } from "@/utills/helpers/hooks/useStudyDay";
import { homeDay } from "@/utills/helpers/planDayView";
import { dayMistakes } from "@/utills/helpers/studyPlanProgress";
import { AppPlanDay } from "./AppPlanDay";
import { AppPlanFrame, AppPlanSkeleton } from "./AppPlanFrame";
import { AppPlanStepScreen } from "./AppPlanStepScreen";

/** Query key of the day on the screen, when it is not the one the plan opened on. */
const DAY_QUERY = "day";

/** The running plan, once its days have loaded. */
export function AppPlanCourse({ plan }: { plan: SavedStudyPlan }) {
  const t = useTranslations("StudyPlan");
  const { categoryId, dayCount } = plan;
  const request = usePlanRequest(`${categoryId}:${dayCount}`, () =>
    getPlanPreview(categoryId, { days: dayCount }),
  );
  if (request.data) return <PlanDays plan={plan} preview={request.data} />;
  return (
    <AppPlanFrame>
      {request.error ? (
        <AppMessage
          text={t("error")}
          action={{ label: t("retry"), onClick: request.retry }}
        />
      ) : (
        <AppPlanSkeleton />
      )}
    </AppPlanFrame>
  );
}

type PlanDaysProps = { plan: SavedStudyPlan; preview: StudyPlanPreview };

/** One day of the plan, or the open step over it (`?step=`, so Android's back button closes it). */
function PlanDays({ plan, preview }: PlanDaysProps) {
  const today = useStudyDay();
  const { days } = preview;
  /** Kept while the screen is open: finishing the day must not swap it for the next one. */
  const [firstDay] = useState(() => homeDay({ plan, days, today }));
  const linkedDay = Number(useSearchParams().get(DAY_QUERY) ?? NaN);
  const index = days[linkedDay] ? linkedDay : firstDay;

  const nav = usePlanStepParam();
  const { store, day, run, startStep, openMistakesRound } = usePlanDayRun(
    index,
    nav,
  );

  /** In place, so that Back still leaves the plan and a step opened next keeps its day. */
  const setDayInUrl = (next: number | null) => {
    const url = new URL(window.location.href);
    if (next == null) url.searchParams.delete(DAY_QUERY);
    else url.searchParams.set(DAY_QUERY, String(next));
    window.history.replaceState(null, "", url);
  };
  /** The day of the old plan must not be the first one of the new. */
  const leavePlan = () => {
    setDayInUrl(null);
    store.reset();
  };

  // An open step of a day that is still loading has its screen too: it shows the wait.
  const showsStep =
    nav.active != null && (!run || run.openStep || run.openMistakes);
  if (showsStep) {
    return (
      <AppPlanStepScreen
        key={`${index}:${nav.active}`}
        run={run}
        failed={day.error != null}
        onRetry={day.retry}
        onClose={nav.close}
      />
    );
  }
  return (
    <AppPlanDay
      view={{ plan, days, index, today }}
      preview={preview}
      mistakesCount={run?.mistakesCount ?? dayMistakes(plan, index).length}
      hasResume={run?.hasResume}
      updatedDays={day.updatedDays}
      onDay={setDayInUrl}
      onStep={(step) => startStep(step, "list")}
      onMistakes={(of) => {
        if (of !== index) setDayInUrl(of);
        openMistakesRound();
      }}
      onNewPlan={leavePlan}
    />
  );
}
