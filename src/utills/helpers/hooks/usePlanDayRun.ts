"use client";

import { useCallback, useEffect, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { STEP_LABEL } from "@/components/StudyPlan/planSteps";
import { getSubjectName } from "@/CONSTS/subjects";
import type { ExamQuestion } from "@/lib/types/exam";
import type {
  DayTestResult,
  LessonCard,
  PlanDayStep,
  PlanLesson,
} from "@/lib/types/studyPlan";
import { weakLesson } from "@/utills/helpers/planAdvice";
import { hasStepResume, stepResumeKey } from "@/utills/helpers/planStepResume";
import {
  dayMistakes,
  dayStepProgress,
  flowNextStep,
  isDayDone,
  isStepOpen,
} from "@/utills/helpers/studyPlanProgress";
import { usePlanDayDoneEvent } from "./usePlanDayDoneEvent";
import { usePlanDaySession } from "./usePlanDaySession";
import { PLAN_STEP_MISTAKES, type PlanStepParam } from "./usePlanStepParam";
import type { PlanStepTracking } from "./usePlanStepProgress";
import { useStudyPlan } from "./useStudyPlan";

/** What opens and closes the day's steps (`usePlanStepParam`, or `usePlanDayNav` around it). */
type PlanStepNav = {
  active: PlanStepParam;
  open: (step: Exclude<PlanStepParam, null>) => void;
  /** `toTop`: the step was finished, so the day's progress is the news. */
  close: (toTop?: boolean) => void;
};

/** Between two steps: the day's progress and what comes next, the same for any finished step. */
export type PlanFlow = {
  doneSteps: number;
  totalSteps: number;
  /** The next step in the day flow; null when the flow is over. */
  next: { step: PlanDayStep; label: string; cards?: LessonCard[] } | null;
  onNext: () => void;
  onToDay: () => void;
};

/** Which lesson to repeat after a failed exam. */
export type PlanRepeatAdvice = {
  /** The topic most mistakes came from; null when none stands out (then: the day's lessons from the start). */
  weakTopic: { subjectId: number; name: string; mistakes: number } | null;
  onOpen: () => void;
};

/** The open step with everything its screen needs. */
export type PlanOpenStep = {
  step: PlanDayStep;
  /** The step's lesson (learn steps). */
  lesson?: PlanLesson;
  cards?: LessonCard[];
  questions: ExamQuestion[];
  categoryId: number;
  resumeKey?: string;
  /** Day / step for analytics. */
  tracking: Omit<PlanStepTracking, "runner">;
  /** The "well done → next" screen, shown once the step is finished. */
  flow: PlanFlow;
  /** Marks the step done (lessons and rounds; the test reports instead). */
  onDone: () => void;
  onAnswered: (questionId: number, correct: boolean) => void;
  onTestResult: (result: DayTestResult, wrongIds: number[]) => void;
  onFixMistakes: () => void;
  /** The lesson to repeat after a failed day exam, from the tickets missed in it. */
  repeatFor: (wrong: ExamQuestion[]) => PlanRepeatAdvice;
};

/** The day's mistakes round, while it is open. */
export type PlanOpenMistakes = {
  /** The day's open mistakes. */
  mistakeIds: readonly number[];
  questionsFor: (ids: readonly number[]) => ExamQuestion[];
  flow: PlanFlow;
  /** A right answer takes the question off the day's list. */
  onAnswered: (questionId: number, correct: boolean) => void;
  /** The round was played to the end (the day's mistakes step counts done). */
  onDone: () => void;
};

/**
 * Working on a plan day, for both looks of it (the website's page, the app's screen): steps open in order, answers go
 * to the day's mistakes, a finished step leads into the next one. `run` is null until the day has loaded.
 */
export function usePlanDayRun(
  index: number,
  { active, open, close }: PlanStepNav,
) {
  const t = useTranslations("StudyPlan");
  const locale = useLocale();
  const store = useStudyPlan();
  const { plan, mode, markStepDone, recordTest, addMistakes, fixMistake } =
    store;
  const day = usePlanDaySession(plan, index, locale);
  const { session, preview, questionsFor } = day;
  /** How the open step was reached, for `plan_step_done`. */
  const openedVia = useRef<"flow" | "list">("list");

  // Steps open in order: a locked step's URL (old link, history) shows the day.
  const lockedStep =
    !!plan &&
    !!session &&
    typeof active === "number" &&
    !!session.steps[active] &&
    !isStepOpen(plan, index, session.steps, active);
  useEffect(() => {
    if (lockedStep) close();
  }, [lockedStep, close]);

  const onLessonAnswer = useCallback(
    (questionId: number, correct: boolean) => {
      if (!correct) addMistakes(index, [questionId]);
    },
    [index, addMistakes],
  );
  const onMistakeAnswer = useCallback(
    (questionId: number, correct: boolean) => {
      if (correct) fixMistake(index, questionId);
    },
    [index, fixMistake],
  );

  const previewDay = preview?.days[index];
  usePlanDayDoneEvent(
    plan && previewDay ? isDayDone(plan, previewDay) : null,
    index + 1,
    plan?.dayCount ?? 0,
    mode,
  );

  /** Opens step `i` (`review` = the day's mistakes round), noting how. */
  const startStep = (i: number, via: "flow" | "list") => {
    openedVia.current = via;
    const kind = (session ?? previewDay)?.steps[i]?.kind;
    open(kind === "review" ? PLAN_STEP_MISTAKES : i);
  };
  const openMistakesRound = () => {
    openedVia.current = "list";
    open(PLAN_STEP_MISTAKES);
  };

  const shared = { store, day, startStep, openMistakesRound };
  if (!plan || !session) return { ...shared, run: null };

  const { steps } = session;
  const progress = dayStepProgress(plan, index, steps);
  const mistakeIds = dayMistakes(plan, index);
  const mistakesCount = questionsFor(mistakeIds).length;
  const reviewIndex = steps.findIndex((s) => s.kind === "review");

  const lessonOf = (step: PlanDayStep) =>
    step.lessonId ? day.lessonById.get(step.lessonId) : undefined;
  const cardsOf = (step: PlanDayStep) =>
    step.lessonId ? day.cardsByLesson.get(step.lessonId) : undefined;
  const stepLabel = (step: PlanDayStep) => {
    const lesson = lessonOf(step);
    // The first thing the lesson teaches: two parts of one topic in a row would read the same.
    if (lesson) {
      const [firstCard] = cardsOf(step) ?? [];
      return firstCard?.title ?? getSubjectName(lesson.subjectId, locale);
    }
    return step.kind === "review"
      ? t("dayMistakesTitle")
      : t(STEP_LABEL[step.kind]);
  };
  /** The flow screen after the step (or mistakes round) `from`. */
  const flowAfter = (from: number, mistakesLeft: boolean): PlanFlow => {
    const next = flowNextStep(plan, index, steps, from, mistakesLeft);
    return {
      doneSteps: progress.done,
      totalSteps: progress.total,
      next:
        next == null
          ? null
          : {
              step: steps[next],
              label: stepLabel(steps[next]),
              cards: cardsOf(steps[next]),
            },
      onNext: () => {
        if (next != null) startStep(next, "flow");
      },
      onToDay: () => close(true),
    };
  };
  const repeatFor = (wrong: ExamQuestion[]): PlanRepeatAdvice => {
    const weak = weakLesson(
      wrong,
      steps,
      (id) => day.lessonById.get(id)?.subjectId,
    );
    const target =
      weak?.stepIndex ?? steps.findIndex((s) => s.kind === "learn");
    return {
      weakTopic: weak && {
        subjectId: weak.subjectId,
        name: getSubjectName(weak.subjectId, locale),
        mistakes: weak.mistakes,
      },
      onOpen: () => {
        if (target === -1) close(true);
        else open(target);
      },
    };
  };
  // Resume inside a step after Back / reload; a changed day starts fresh.
  const resumeKeyOf = (stepIndex: number) =>
    session.hash
      ? stepResumeKey({
          categoryId: plan.categoryId,
          dayCount: plan.dayCount,
          startDay: plan.startDay,
          dayIndex: index,
          stepIndex,
          dayHash: session.hash,
        })
      : undefined;

  const openStepAt = (i: number): PlanOpenStep => {
    const step = steps[i];
    const lesson = lessonOf(step);
    return {
      step,
      lesson,
      cards: cardsOf(step),
      questions: day.questionsOf(step),
      categoryId: plan.categoryId,
      resumeKey: resumeKeyOf(i),
      tracking: { day: index + 1, step: i + 1, days: plan.dayCount, mode },
      flow: flowAfter(i, mistakesCount > 0),
      onDone: () => markStepDone(index, i, openedVia.current),
      onAnswered: onLessonAnswer,
      // Only a passed test closes the step; its wrong answers join the day's mistakes either way.
      onTestResult: (result, wrongIds) =>
        recordTest(index, i, result, wrongIds),
      onFixMistakes: openMistakesRound,
      repeatFor,
    };
  };
  const hasOpenStep =
    typeof active === "number" && !lockedStep && !!steps[active];
  const openMistakes: PlanOpenMistakes | null =
    active === PLAN_STEP_MISTAKES
      ? {
          mistakeIds,
          questionsFor,
          flow: flowAfter(reviewIndex, false),
          onAnswered: onMistakeAnswer,
          // Also reached from a failed day exam: the round counts as the day's
          // mistakes step either way, and the flow then leads back to the exam.
          onDone: () => {
            if (reviewIndex !== -1) {
              markStepDone(index, reviewIndex, openedVia.current);
            }
          },
        }
      : null;

  return {
    ...shared,
    run: {
      steps,
      progress,
      /** The day's mistakes not fixed yet. */
      mistakesCount,
      /** The day has a step of its own for them. */
      hasReviewStep: reviewIndex !== -1,
      openStep: hasOpenStep ? openStepAt(active) : null,
      openMistakes,
      /** Whether a step was left midway. */
      hasResume: (i: number) => {
        const key = resumeKeyOf(i);
        return !!key && hasStepResume(key);
      },
    },
  };
}
