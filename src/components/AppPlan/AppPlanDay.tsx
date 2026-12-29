"use client";

import { useTranslations } from "next-intl";
import { PlanUpdatedNotice } from "@/components/StudyPlan/PlanPrimitives";
import { PlanSaveAlert } from "@/components/StudyPlan/PlanSaveNotice";
import type { StudyPlanPreview } from "@/lib/types/studyPlan";
import {
  isBackAfterBreak,
  planDayAction,
  planDayState,
  type PlanDayView,
} from "@/utills/helpers/planDayView";
import { AppPlanAction } from "./AppPlanAction";
import { AppPlanAfterDay } from "./AppPlanAfterDay";
import { AppPlanBack } from "./AppPlanBack";
import { AppPlanBoard } from "./AppPlanBoard";
import { AppPlanFrame } from "./AppPlanFrame";
import { AppPlanMenu } from "./AppPlanMenu";
import { AppPlanSteps } from "./AppPlanSteps";

type AppPlanDayProps = {
  view: PlanDayView;
  preview: StudyPlanPreview;
  /** The day's mistakes not fixed yet. */
  mistakesCount: number;
  /** Whether a step was left midway; not known until the day has loaded. */
  hasResume?: (step: number) => boolean;
  /** Days that started afresh because their tickets changed. */
  updatedDays: number[];
  onDay: (index: number) => void;
  onStep: (step: number) => void;
  /** Opens the mistakes of a day (not always the one on the screen). */
  onMistakes: (day: number) => void;
  /** Puts this plan away. */
  onNewPlan: () => void;
};

/** The plan and its day in one screen: the days as a strip, what this one is, its steps, one button. */
export function AppPlanDay({
  view,
  preview,
  mistakesCount,
  hasResume,
  updatedDays,
  onDay,
  onStep,
  onMistakes,
  onNewPlan,
}: AppPlanDayProps) {
  const t = useTranslations("StudyPlan");
  const state = planDayState(view);
  const action = planDayAction(view, mistakesCount);
  const isBack = state === "open" && isBackAfterBreak(view);
  const isDone = state === "done" || state === "planDone";
  const openMistakes = () => onMistakes(view.index);

  const steps = (
    <AppPlanSteps
      view={view}
      next={action.kind === "step" ? action.step : null}
      mistakesCount={mistakesCount}
      onStep={onStep}
    />
  );

  return (
    <AppPlanFrame
      action={
        <AppPlanMenu
          view={view}
          preview={preview}
          onDay={onDay}
          onNewPlan={onNewPlan}
        />
      }
    >
      <AppPlanBoard view={view} state={state} isBack={isBack} onDay={onDay} />
      <div
        key={view.index}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
      >
        <PlanSaveAlert className="m-4 installed:border-0" />
        {updatedDays.includes(view.index) && (
          <PlanUpdatedNotice days={[view.index]} className="m-4" />
        )}
        {isBack && <AppPlanBack view={view} onMistakes={onMistakes} />}
        {state === "locked" && (
          <p className="px-4 pt-4 pb-1 text-sm text-fg-muted">
            {t("dayLocked")}
          </p>
        )}
        {isDone && (
          <AppPlanAfterDay
            view={view}
            examOnButton={action.kind === "exam"}
            onStep={onStep}
          />
        )}
        {steps}
      </div>
      <AppPlanAction
        view={view}
        action={action}
        mistakesCount={mistakesCount}
        hasResume={hasResume}
        onDay={onDay}
        onStep={onStep}
        onMistakes={openMistakes}
      />
    </AppPlanFrame>
  );
}
