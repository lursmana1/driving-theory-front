"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import type { ExamQuestion } from "@/lib/types/exam";
import { examCtaPillBase } from "@/layoutComponents/Header/headerStyles";
import { PlanQuizRunner } from "./PlanQuizRunner";
import { PlanDayPage, PlanStepHeader } from "./PlanDayLayout";
import { PlanStepNext, type PlanFlow } from "./PlanStepNext";

type PlanMistakesRoundProps = {
  /** The day's open mistakes when the round opens. */
  mistakeIds: readonly number[];
  questionsFor: (ids: readonly number[]) => ExamQuestion[];
  dayLabel: string;
  headingRef: React.Ref<HTMLHeadingElement>;
  flow: PlanFlow;
  /** A right answer takes the question off the day's list. */
  onAnswered: (questionId: number, correct: boolean) => void;
  /** The round was played to the end (the day's mistakes step counts done). */
  onDone: () => void;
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
            className={`h-11 px-6 text-sm ${examCtaPillBase}`}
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
        icon="repeat"
        eyebrow={dayLabel}
        title={t("dayMistakesTitle")}
        headingRef={headingRef}
      />
      {renderBody()}
    </PlanDayPage>
  );
}
