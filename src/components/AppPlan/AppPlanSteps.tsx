import { useLocale, useTranslations } from "next-intl";
import { LineIcon, type LineIconName } from "@/components/Icon/LineIcon";
import { STEP_LABEL } from "@/components/StudyPlan/planSteps";
import { PlanTopicSign } from "@/components/StudyPlan/PlanTopicSign";
import { getSubjectName } from "@/CONSTS/subjects";
import type { PlanStep, PlanStepKind } from "@/lib/types/studyPlan";
import { dayWork, type PlanDayView } from "@/utills/helpers/planDayView";
import {
  dayStatus,
  isStepComplete,
  isStepOpen,
} from "@/utills/helpers/studyPlanProgress";

type AppPlanStepsProps = {
  view: PlanDayView;
  /** The step the button under the list opens. */
  next: number | null;
  mistakesCount: number;
  onStep: (step: number) => void;
};

/** The day's steps as rows: the topic's sign, what is in it, a tick when done. They open in order. */
export function AppPlanSteps({
  view,
  next,
  mistakesCount,
  onStep,
}: AppPlanStepsProps) {
  const { plan, days, index, today } = view;
  const { steps, lessons } = days[index];
  const isClosedDay = dayStatus(plan, days, index, today) === "locked";

  return (
    <ol className="divide-y divide-line">
      {dayWork(steps, mistakesCount > 0).map((i) => (
        <StepRow
          key={i}
          step={steps[i]}
          subjectId={
            lessons.find(({ id }) => id === steps[i].lessonId)?.subjectId
          }
          test={
            steps[i].kind === "test" ? plan.tests[String(index)] : undefined
          }
          isDone={isStepComplete(plan, index, i, steps[i].kind)}
          isNext={i === next}
          mistakesCount={mistakesCount}
          onOpen={
            !isClosedDay && isStepOpen(plan, index, steps, i)
              ? () => onStep(i)
              : undefined
          }
        />
      ))}
    </ol>
  );
}

const ICON = {
  learn: "book",
  review: "repeat",
  mix: "ticket",
  extra: "ticket",
  test: "timer",
  exam: "clipboardCheck",
} satisfies Record<PlanStepKind, LineIconName>;

type StepRowProps = {
  step: PlanStep;
  /** The lesson's topic. */
  subjectId?: number;
  /** The day exam's best try. */
  test?: { correct: number; total: number };
  isDone: boolean;
  isNext: boolean;
  mistakesCount: number;
  /** Left out while an earlier step is still to do. */
  onOpen?: () => void;
};

function StepRow({
  step,
  subjectId,
  test,
  isDone,
  isNext,
  mistakesCount,
  onOpen,
}: StepRowProps) {
  const t = useTranslations("StudyPlan");
  const tApp = useTranslations("AppPlan");
  const locale = useLocale();
  const name =
    subjectId == null
      ? t(STEP_LABEL[step.kind])
      : getSubjectName(subjectId, locale);

  const detail = () => {
    if (step.kind === "exam") return t("examBody");
    if (test) {
      return t("testResult", { correct: test.correct, total: test.total });
    }
    const count = step.kind === "review" ? mistakesCount : step.questionCount;
    const questions = t("stepQuestions", { count });
    return step.cardCount
      ? `${tApp("cards", { count: step.cardCount })} · ${questions}`
      : questions;
  };
  const status = () => {
    if (isDone) return t("statusDone");
    if (isNext) return t("stepNext");
    return onOpen ? null : t("stepLocked");
  };
  const readOut = status();

  return (
    <li>
      <button
        type="button"
        onClick={onOpen}
        disabled={!onOpen}
        aria-current={isNext ? "step" : undefined}
        className={`flex min-h-17 w-full items-center gap-3 px-4 py-2.5 text-left enabled:active:bg-surface-sunken ${isNext ? "bg-accent-soft" : ""}`}
      >
        {subjectId == null ? (
          <span
            aria-hidden
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xs bg-surface-strong"
          >
            <LineIcon name={ICON[step.kind]} className="h-6 w-6" />
          </span>
        ) : (
          <PlanTopicSign subjectId={subjectId} size="tile" />
        )}
        <span className="min-w-0 flex-1">
          <span className="block text-body leading-snug font-semibold">
            {name}
            {readOut && <span className="sr-only">{` (${readOut})`}</span>}
          </span>
          <span className="block text-sm text-fg-muted tabular-nums">
            {detail()}
          </span>
        </span>
        {isDone && (
          <LineIcon
            name="check"
            strokeWidth={3}
            className="h-5 w-5 shrink-0 text-success"
          />
        )}
      </button>
    </li>
  );
}
