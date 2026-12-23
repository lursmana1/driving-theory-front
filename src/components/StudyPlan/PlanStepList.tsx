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
import { LineIcon, type LineIconName } from "@/components/Icon/LineIcon";
import { getSubjectName } from "@/CONSTS/subjects";
import { PlanLessonPreview } from "./PlanLessonPreview";
import { STEP_ICON, STEP_LABEL } from "./planSteps";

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

const NODE_CLASS: Record<RowState, string> = {
  done: "bg-success font-bold text-on-accent",
  next: "bg-accent text-on-accent shadow-glow",
  locked: "border border-line bg-surface-muted text-fg-faint",
  open: "border border-line bg-surface text-fg-muted",
};

/** Finished and locked rows stay one short line, so the next step is on the first phone screen. */
const CARD_CLASS: Record<RowState, string> = {
  done: "flex-row items-center border-line bg-surface py-2 pr-2 pl-4",
  next: "flex-col border-accent bg-surface p-4 shadow-raised sm:flex-row sm:items-center",
  locked: "flex-row items-center border-line bg-surface-muted px-4 py-2",
  open: "flex-col border-line bg-surface p-4 sm:flex-row sm:items-center",
};

/** Screen-reader status after the step's name (none for a plain open row). */
const STATUS_KEY = {
  done: "statusDone",
  next: "stepNext",
  locked: "stepLocked",
} as const satisfies Partial<Record<RowState, string>>;

/** Node icon by state; other rows show the step kind's own icon. */
const STATE_ICON: Partial<Record<RowState, LineIconName>> = {
  done: "check",
  locked: "lock",
};

function rowState(done: boolean, isNext: boolean, locked: boolean): RowState {
  if (done) return "done";
  if (isNext) return "next";
  if (locked) return "locked";
  return "open";
}

/** The day path: one node per step on a vertical line. */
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
    <ol>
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
          isLast={i === steps.length - 1}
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
  isLast: boolean;
  resumable: boolean;
  mistakesCount: number;
  onStart: () => void;
  onMistakes: () => void;
};

/** One step of the day path: node on the line, name, description, action. */
function PlanStepRow({
  step,
  stepIndex,
  dayIndex,
  categoryId,
  lesson,
  cards,
  test,
  state,
  isLast,
  resumable,
  mistakesCount,
  onStart,
  onMistakes,
}: PlanStepRowProps) {
  const t = useTranslations("StudyPlan");
  const locale = useLocale();
  const done = state === "done";
  const locked = state === "locked";
  const icon = STATE_ICON[state] ?? STEP_ICON[step.kind];
  const status = state === "open" ? null : t(STATUS_KEY[state]);
  const badge = optionalBadge(t, step);
  const result = test
    ? ` · ${t("testResult", { correct: test.correct, total: test.total })}`
    : "";

  return (
    <li
      className="flex gap-3 sm:gap-4"
      data-plan-step={stepIndex}
      aria-current={state === "next" ? "step" : undefined}
    >
      <div className="relative flex w-11 shrink-0 justify-center">
        {!isLast && (
          <span
            className={`absolute top-11 bottom-0 w-0.5 ${done ? "bg-success" : "bg-line"}`}
            aria-hidden
          />
        )}
        <span
          className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full text-lg ${NODE_CLASS[state]}`}
          aria-hidden
        >
          <LineIcon
            name={icon}
            className="h-5 w-5"
            strokeWidth={done ? 3 : 2}
          />
        </span>
      </div>
      <div
        className={`mb-2 flex min-h-11 min-w-0 flex-1 gap-3 rounded-card border ${CARD_CLASS[state]}`}
      >
        <div className="min-w-0 flex-1">
          <p
            className={`text-sm font-semibold ${locked ? "text-fg-muted" : "text-fg"}`}
          >
            {lesson
              ? getSubjectName(lesson.subjectId, locale)
              : t(STEP_LABEL[step.kind])}
            {status && <span className="sr-only">{` (${status})`}</span>}
            {/* A plain space, not a margin: a tag that moves to the next line starts at its left edge. */}
            {badge && " "}
            {badge && (
              <span
                className={`inline-block whitespace-nowrap rounded-xs px-2 py-0.5 text-2xs font-medium ${badge.className}`}
              >
                {badge.label}
              </span>
            )}
          </p>
          {cards && <PlanLessonPreview cards={cards} />}
          {!cards && (
            <p className="mt-0.5 text-xs text-fg-subtle">
              {stepBody(t, step, mistakesCount, locked)}
              {result}
            </p>
          )}
        </div>
        {!locked && (
          <StepAction
            step={step}
            done={done}
            primary={state === "next"}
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

/** The pill after an optional step's name: extra tickets are the plan's final part. */
function optionalBadge(
  t: ReturnType<typeof useTranslations<"StudyPlan">>,
  step: PlanDayStep,
): { label: string; className: string } | null {
  if (isStepRequired(step.kind)) return null;
  if (step.kind === "extra") {
    return {
      label: t("stepFinalPart"),
      className: "bg-accent-soft text-accent",
    };
  }
  return {
    label: t("stepOptional"),
    className: "bg-surface-sunken text-fg-subtle",
  };
}

/** The row's one-line description. */
function stepBody(
  t: ReturnType<typeof useTranslations<"StudyPlan">>,
  step: PlanDayStep,
  mistakesCount: number,
  locked: boolean,
): string {
  switch (step.kind) {
    case "review":
      if (mistakesCount > 0) {
        return t("reviewDayBody", { count: mistakesCount });
      }
      // Before the lessons are done, "no mistakes" would be premature.
      return locked ? t("reviewDayIntro") : t("reviewDayNone");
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
  const className = `inline-flex h-11 shrink-0 items-center justify-center px-5 text-sm ${
    primary ? examCtaPillBase : outlinePillBase
  }`;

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
