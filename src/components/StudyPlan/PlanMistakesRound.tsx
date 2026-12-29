"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { examCtaPillBase } from "@/layoutComponents/Header/headerStyles";
import type { PlanOpenMistakes } from "@/utills/helpers/hooks/usePlanDayRun";
import { PlanQuizRunner } from "./PlanQuizRunner";
import { PlanDayPage, PlanStepHeader } from "./PlanDayLayout";
import { PlanStepNext } from "./PlanStepNext";

type PlanMistakesRoundProps = PlanOpenMistakes & {
  dayLabel: string;
  headingRef: React.Ref<HTMLHeadingElement>;
  onClose: () => void;
};

/**
 * The day's mistakes round (`?step=mistakes`), from the day path, the day-1
 * banner or a failed day exam; then the flow screen. Its questions are frozen
 * when it opens: fixing shrinks the day's list, not the round.
 */
export function PlanMistakesRound({
  mistakeIds,
  questionsFor,
  dayLabel,
  headingRef,
  flow,
  onAnswered,
  onDone,
  onClose,
}: PlanMistakesRoundProps) {
  const t = useTranslations("StudyPlan");
  const [ids] = useState(mistakeIds);
  const [finished, setFinished] = useState(false);
  const round = questionsFor(ids);

  /** The round, then the flow screen; an empty round (all fixed) says so. */
  const renderBody = () => {
    if (finished) return <PlanStepNext finished="mistakes" {...flow} />;
    if (round.length === 0) {
      return (
        <div className="space-y-4 rounded-card border border-success bg-success-soft p-5">
          <p className="text-sm text-fg">{t("dayMistakesNone")}</p>
          <button
            type="button"
            onClick={onClose}
            className={`h-11 w-full px-6 text-sm sm:w-auto ${examCtaPillBase}`}
          >
            {t("backToDay")}
          </button>
        </div>
      );
    }
    return (
      <PlanQuizRunner
        questions={round}
        onAnswered={onAnswered}
        onFinish={() => {
          onDone();
          setFinished(true);
        }}
      />
    );
  };

  return (
    <PlanDayPage>
      <PlanStepHeader
        backLabel={dayLabel}
        onBack={onClose}
        title={t("dayMistakesTitle")}
        headingRef={headingRef}
      />
      {renderBody()}
    </PlanDayPage>
  );
}
