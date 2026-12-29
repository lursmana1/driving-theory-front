"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  AppMessage,
  AppQuestionSkeleton,
} from "@/components/AppParts/AppMessage";
import {
  AppCloseButton,
  AppScreen,
  AppScreenTop,
} from "@/components/AppParts/AppScreen";
import type { ExamQuestion } from "@/lib/types/exam";
import type {
  PlanOpenMistakes,
  PlanOpenStep,
} from "@/utills/helpers/hooks/usePlanDayRun";
import {
  planLessonItems,
  type PlanLessonItem,
} from "@/utills/helpers/planLessonItems";
import { AppPlanLesson } from "./AppPlanLesson";
import { AppPlanStepDone } from "./AppPlanStepDone";
import { AppPlanTest } from "./AppPlanTest";

type AppPlanStepScreenProps = {
  /** The open step or the day's mistakes; null while the day loads. */
  run: {
    openStep: PlanOpenStep | null;
    openMistakes: PlanOpenMistakes | null;
  } | null;
  /** The day did not load. */
  failed: boolean;
  onRetry: () => void;
  onClose: () => void;
};

/** One step of the day over the whole screen, without the bottom bar. Key it by the step. */
export function AppPlanStepScreen({
  run,
  failed,
  onRetry,
  onClose,
}: AppPlanStepScreenProps) {
  const t = useTranslations("StudyPlan");
  const tClose = useTranslations("AppTickets")("close");

  const renderBody = () => {
    if (run?.openMistakes) {
      return <MistakesRound {...run.openMistakes} onClose={onClose} />;
    }
    if (run?.openStep) return <Step {...run.openStep} onClose={onClose} />;
    return (
      <>
        <AppScreenTop>
          <AppCloseButton label={tClose} onClick={onClose} />
        </AppScreenTop>
        {failed ? (
          <AppMessage
            text={t("error")}
            action={{ label: t("retry"), onClick: onRetry }}
          />
        ) : (
          <AppQuestionSkeleton />
        )}
      </>
    );
  };

  return (
    <AppScreen title={t("title")} fullScreen>
      {renderBody()}
    </AppScreen>
  );
}

const asItems = (questions: ExamQuestion[]): PlanLessonItem[] =>
  questions.map((question) => ({ kind: "question", question }));

/** A lesson, a round of tickets or the day exam, then „well done“ and what comes next. */
function Step(props: PlanOpenStep & { onClose: () => void }) {
  const { step, cards, questions, tracking, flow, onDone, onClose } = props;
  const [finished, setFinished] = useState(false);
  // Fixed on opening: the day is saved with every answer, and the lesson must not start over.
  const [items] = useState(() =>
    cards ? planLessonItems(cards, questions) : asItems(questions),
  );

  if (finished) {
    return (
      <AppPlanStepDone
        finished={step.kind === "learn" ? "learn" : "step"}
        cards={cards}
        flow={flow}
      />
    );
  }
  if (step.kind === "test") return <AppPlanTest {...props} />;
  return (
    <AppPlanLesson
      items={items}
      resumeKey={props.resumeKey}
      tracking={{ ...tracking, runner: cards ? "lesson" : "quiz" }}
      onAnswered={props.onAnswered}
      onFinish={() => {
        onDone();
        setFinished(true);
      }}
      onClose={onClose}
    />
  );
}

/** The day's mistakes again. Fixing one shortens the day's list, not the round that is running. */
function MistakesRound({
  mistakeIds,
  questionsFor,
  flow,
  onAnswered,
  onDone,
  onClose,
}: PlanOpenMistakes & { onClose: () => void }) {
  const t = useTranslations("StudyPlan");
  const tClose = useTranslations("AppTickets")("close");
  const [items] = useState(() => asItems(questionsFor(mistakeIds)));
  const [finished, setFinished] = useState(false);

  if (finished) return <AppPlanStepDone finished="mistakes" flow={flow} />;
  if (items.length === 0) {
    return (
      <>
        <AppScreenTop>
          <AppCloseButton label={tClose} onClick={onClose} />
        </AppScreenTop>
        <AppMessage
          text={t("dayMistakesNone")}
          action={{ label: t("backToDay"), onClick: onClose }}
        />
      </>
    );
  }
  return (
    <AppPlanLesson
      items={items}
      onAnswered={onAnswered}
      onFinish={() => {
        onDone();
        setFinished(true);
      }}
      onClose={onClose}
    />
  );
}
