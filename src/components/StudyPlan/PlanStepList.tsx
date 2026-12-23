"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type {
  DayTestResult,
  LessonCard,
  PlanDayStep,
  PlanLesson,
  SavedStudyPlan,
} from "@/lib/types/studyPlan";
import {
  isStepComplete,
  isStepRequired,
} from "@/utills/helpers/studyPlanProgress";
import { PLAN_STEP_PARAM } from "@/CONSTS/studyPlan";
import {
  examCtaPillBase,
  outlinePillBase,
} from "@/layoutComponents/Header/headerStyles";
import { LineIcon } from "@/components/Icon/LineIcon";
import { getSubjectName } from "@/CONSTS/subjects";
import { PlanLessonPreview } from "./PlanLessonPreview";
import { STEP_LABEL } from "./planSteps";

type PlanStepListProps = {
  plan: SavedStudyPlan;
  dayIndex: number;
  steps: PlanDayStep[];
  lessonById: ReadonlyMap<string, PlanLesson>;
  /** Cards of the day's card lessons: the row shows what the lesson teaches. */
  cardsByLesson: ReadonlyMap<string, LessonCard[]>;
  /** The day flow's next step (filled node + button). */
  nextStep: number | undefined;
  /** Steps open in order (`isStepOpen`); a locked row has no button. */
  isOpen: (stepIndex: number) => boolean;
  /** The day's open mistakes: the `review` row runs them. */
  mistakesCount: number;
  onStart: (stepIndex: number) => void;
  onMistakes: () => void;
  /** Whether a step was left midway (its button says "continue"). */
  hasResume?: (stepIndex: number) => boolean;
};

/** How a row looks: finished, the flow's next one, locked until earlier steps are done, or open. */
type RowState = "done" | "next" | "locked" | "open";

const ROW_CLASS: Record<RowState, string> = {
  done: "py-1.5 pr-2",
  next: "bg-accent-soft py-5",
  locked: "py-3",
  open: "py-3",
};

/** Screen-reader status after the step's name (none for a plain open row). */
const STATUS_KEY = {
  done: "statusDone",
  next: "stepNext",
  locked: "stepLocked",
} as const satisfies Partial<Record<RowState, string>>;

function rowState(done: boolean, isNext: boolean, locked: boolean): RowState {
  if (done) return "done";
  if (isNext) return "next";
  if (locked) return "locked";
  return "open";
}

/** The day as a plain list: the next step is open and big, the others stay one line each. Goes inside a `PlanFoldCard`. */
export function PlanStepList({
  plan,
  dayIndex,
  steps,
  lessonById,
  cardsByLesson,
  nextStep,
  isOpen,
  mistakesCount,
  onStart,
  onMistakes,
  hasResume,
}: PlanStepListProps) {
  return (
    <ol className="divide-y divide-line">
      {steps.map((step, i) => (
        <PlanStepRow
          key={i}
          step={step}
          stepIndex={i}
          dayIndex={dayIndex}
          categoryId={plan.categoryId}
          lesson={step.lessonId ? lessonById.get(step.lessonId) : undefined}
          cards={step.lessonId ? cardsByLesson.get(step.lessonId) : undefined}
          test={step.kind === "test" ? plan.tests[String(dayIndex)] : undefined}
          state={rowState(
            isStepComplete(plan, dayIndex, i, step.kind),
            i === nextStep,
            !isOpen(i),
          )}
          resumable={hasResume?.(i) ?? false}
          mistakesCount={mistakesCount}
          onStart={() => onStart(i)}
          onMistakes={onMistakes}
        />
      ))}
    </ol>
  );
}

type PlanStepRowProps = {
  step: PlanDayStep;
  stepIndex: number;
  dayIndex: number;
  categoryId: number;
  lesson?: PlanLesson;
  cards?: LessonCard[];
  /** The day exam's best try (test row only). */
  test?: DayTestResult;
  state: RowState;
  resumable: boolean;
  mistakesCount: number;
  onStart: () => void;
  onMistakes: () => void;
};

/** One step of the day: number or tick, name, what it teaches, action. */
function PlanStepRow({
  step,
  stepIndex,
  dayIndex,
  categoryId,
  lesson,
  cards,
  test,
  state,
  resumable,
  mistakesCount,
  onStart,
  onMistakes,
}: PlanStepRowProps) {
  const t = useTranslations("StudyPlan");
  const locale = useLocale();
  const done = state === "done";
  const locked = state === "locked";
  const isNext = state === "next";
  /** A button with words doesn't fit next to the text on a phone: it goes under it there. */
  const stacked = hasTextAction(step, state);
  // A done row is only lower because its small icon is; with a text button it is as roomy as an open one.
  const rowClass = ROW_CLASS[done && stacked ? "open" : state];
  const status = state === "open" ? null : t(STATUS_KEY[state]);
  const optional = optionalLabel(t, step);
  /** One line of text; a locked step keeps it for later, a lesson shows its signs instead. */
  const body =
    locked && step.kind !== "test" ? null : stepBody(t, step, mistakesCount);
  const result = test
    ? t("testResult", { correct: test.correct, total: test.total })
    : null;

  return (
    <li
      className={`flex gap-3 px-4 ${rowClass} ${stacked ? "items-start" : "items-center"} ${isNext ? "" : "sm:items-center"}`}
      data-plan-step={stepIndex}
      aria-current={isNext ? "step" : undefined}
    >
      <span
        className={`flex h-7 w-6 shrink-0 items-center text-lg font-bold tabular-nums ${isNext ? "text-accent" : "text-fg-subtle"}`}
        aria-hidden
      >
        {done ? (
          <LineIcon
            name="check"
            className="h-5 w-5 text-success"
            strokeWidth={3}
          />
        ) : (
          stepIndex + 1
        )}
      </span>
      <div
        className={`flex min-w-0 flex-1 gap-x-4 gap-y-3 ${stacked ? "flex-col sm:flex-row sm:items-center" : "items-center"}`}
      >
        {/* A long name and its signs don't fit one phone line: they stack there. */}
        <div
          className={`flex min-w-0 flex-1 flex-col ${isNext ? "gap-3" : "gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"}`}
        >
          <div>
            <p
              className={
                isNext
                  ? "text-lg font-bold text-fg"
                  : `text-sm font-medium ${locked ? "text-fg-muted" : "text-fg"}`
              }
            >
              {lesson
                ? getSubjectName(lesson.subjectId, locale)
                : t(STEP_LABEL[step.kind])}
              {status && <span className="sr-only">{` (${status})`}</span>}
            </p>
            {!cards && (body || optional) && (
              <p className="mt-0.5 text-xs text-fg-subtle">
                {[optional, body, result].filter(Boolean).join(" · ")}
              </p>
            )}
          </div>
          {cards && (
            <div className={done ? "hidden sm:block" : ""}>
              <PlanLessonPreview cards={cards} size={isNext ? "lg" : "sm"} />
            </div>
          )}
        </div>
        {!locked && (
          <StepAction
            step={step}
            done={done}
            primary={isNext}
            categoryId={categoryId}
            planStep={`${dayIndex}.${stepIndex}`}
            resumable={resumable}
            mistakesCount={mistakesCount}
            onStart={onStart}
            onMistakes={onMistakes}
          />
        )}
      </div>
    </li>
  );
}

/** The row ends with a button that has words (`StepAction`), not with the small "again" icon or nothing. */
function hasTextAction(step: PlanDayStep, state: RowState): boolean {
  if (state === "locked") return false;
  if (state === "done") return step.kind === "exam" || step.kind === "review";
  return true;
}

/** Said before an optional step's description: extra tickets are the plan's final part. */
function optionalLabel(
  t: ReturnType<typeof useTranslations<"StudyPlan">>,
  step: PlanDayStep,
): string | null {
  if (isStepRequired(step.kind)) return null;
  return t(step.kind === "extra" ? "stepFinalPart" : "stepOptional");
}

/** The row's one-line description. */
function stepBody(
  t: ReturnType<typeof useTranslations<"StudyPlan">>,
  step: PlanDayStep,
  mistakesCount: number,
): string {
  switch (step.kind) {
    case "review":
      return mistakesCount > 0
        ? t("reviewDayBody", { count: mistakesCount })
        : t("reviewDayNone");
    case "exam":
      return t("examBody");
    case "extra":
      return t("extraBody", { count: step.questionCount });
    default:
      return t("stepQuestions", { count: step.questionCount });
  }
}

type StepActionProps = {
  step: PlanDayStep;
  done: boolean;
  /** The day's next required step gets the filled button. */
  primary: boolean;
  categoryId: number;
  /** `<day>.<step>`: the exam page marks it done when finished. */
  planStep: string;
  /** Left midway: "continue" instead of "start" / "again". */
  resumable: boolean;
  mistakesCount: number;
  onStart: () => void;
  onMistakes: () => void;
};

/**
 * Learn / mix / test run here, review runs the day's mistakes here (nothing
 * to do without mistakes); the full mock opens /exam, which marks the step
 * done once the exam is finished.
 */
function StepAction({
  step,
  done,
  primary,
  categoryId,
  planStep,
  resumable,
  mistakesCount,
  onStart,
  onMistakes,
}: StepActionProps) {
  const t = useTranslations("StudyPlan");
  const className = primary
    ? `inline-flex h-12 shrink-0 items-center justify-center px-8 text-base ${examCtaPillBase}`
    : `inline-flex h-11 shrink-0 items-center justify-center px-5 text-sm ${outlinePillBase}`;

  if (step.kind === "review") {
    if (mistakesCount === 0) return null;
    return (
      <button type="button" onClick={onMistakes} className={className}>
        {t("reviewFix")}
      </button>
    );
  }

  if (step.kind === "exam") {
    return (
      <Link
        href={`/exam?category=${categoryId}&${PLAN_STEP_PARAM}=${planStep}`}
        className={className}
      >
        {t("examOpen")}
      </Link>
    );
  }

  const startLabel = resumable
    ? t("stepContinue")
    : t(done ? "stepAgain" : "stepStart");
  if (done) {
    return (
      <button
        type="button"
        onClick={onStart}
        aria-label={startLabel}
        title={startLabel}
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-control text-fg-subtle transition hover:bg-surface-muted hover:text-fg"
      >
        <LineIcon
          name={resumable ? "arrowRight" : "repeat"}
          className="h-5 w-5"
        />
      </button>
    );
  }
  return (
    <button type="button" onClick={onStart} className={className}>
      {startLabel}
    </button>
  );
}
