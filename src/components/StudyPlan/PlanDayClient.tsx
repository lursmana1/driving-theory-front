"use client";

import { useCallback, useEffect, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { useAuth } from "@/contexts/UserContext";
import type { PlanDayStep } from "@/lib/types/studyPlan";
import { useStudyPlan } from "@/utills/helpers/hooks/useStudyPlan";
import { usePlanDaySession } from "@/utills/helpers/hooks/usePlanDaySession";
import { useStudyDay } from "@/utills/helpers/hooks/useStudyDay";
import { PLAN_STEP_MISTAKES } from "@/utills/helpers/hooks/usePlanStepParam";
import { usePlanDayNav } from "@/utills/helpers/hooks/usePlanDayNav";
import {
  dayMistakes,
  dayStatus,
  dayStepProgress,
  flowNextStep,
  isDayDone,
  isStepOpen,
  openExtraStep,
  plannedDay,
  shownDay,
} from "@/utills/helpers/studyPlanProgress";
import { outlinePillBase } from "@/layoutComponents/Header/headerStyles";
import { ProfileSectionSpinner } from "@/components/Profile/ProfileSectionSpinner";
import { usePlanDayDoneEvent } from "@/utills/helpers/hooks/usePlanDayDoneEvent";
import { hasStepResume, stepResumeKey } from "@/utills/helpers/planStepResume";
import { getSubjectName } from "@/CONSTS/subjects";
import { weakLesson } from "@/utills/helpers/planAdvice";
import type { ExamQuestion } from "@/lib/types/exam";
import { PlanTopicList } from "./PlanTopicList";
import { PlanDayHeader } from "./PlanDayHeader";
import { PlanStepList } from "./PlanStepList";
import { PlanStepRunner } from "./PlanStepRunner";
import { PlanMistakesRound } from "./PlanMistakesRound";
import { PlanDayDone } from "./PlanDayDone";
import { PlanDayPage, PlanDayShell } from "./PlanDayLayout";
import type { PlanFlow } from "./PlanStepNext";
import {
  PlanBackButton,
  PlanLoadError,
  PlanUpdatedNotice,
} from "./PlanPrimitives";
import type { PlanRepeatAdvice } from "./PlanDayTestResult";
import { PlanFoldCard } from "./PlanFold";
import { STEP_LABEL } from "./planSteps";

type PlanDayClientProps = {
  index: number;
};

/** `active` value of the day's mistakes round (steps are 0, 1, ...). */
const MISTAKES = PLAN_STEP_MISTAKES;

/**
 * `/plan/day/[index]`: the day's path, or the open step on top of it. The
 * open step is `?step=<i>` / `?step=mistakes` (old links: `?fix=1`), so the
 * phone's Back closes it. Steps open in order, and a finished step leads
 * straight into the next one (the day flow).
 */
export default function PlanDayClient({ index }: PlanDayClientProps) {
  const t = useTranslations("StudyPlan");
  const locale = useLocale();
  const { user } = useAuth();
  const {
    plan,
    ready,
    mode,
    unreachable,
    retry,
    markStepDone,
    recordTest,
    addMistakes,
    fixMistake,
  } = useStudyPlan();
  const today = useStudyDay();
  const { active, open, close, headingRef } = usePlanDayNav();
  const day = usePlanDaySession(plan, index, locale);
  const { session, preview } = day;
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

  // No plan at all (a guest who opened a day link): the picker is on /plan.
  const router = useRouter();
  const noPlan = ready && !unreachable && !plan;
  useEffect(() => {
    if (noPlan) router.replace("/plan");
  }, [noPlan, router]);

  const eventDay = preview?.days[index];
  usePlanDayDoneEvent(
    plan && eventDay ? isDayDone(plan, eventDay) : null,
    index + 1,
    plan?.dayCount ?? 0,
    mode,
  );

  if (!ready || noPlan) return <ProfileSectionSpinner label={t("loading")} />;
  if (unreachable) {
    return (
      <PlanDayShell>
        <PlanLoadError onRetry={retry} />
      </PlanDayShell>
    );
  }
  if (!plan || !day.inPlan) {
    return (
      <PlanDayShell>
        <Link
          href="/plan"
          className={`h-11 w-full px-6 sm:w-auto ${outlinePillBase}`}
        >
          {plan ? t("backToPlan") : t("startPlan")}
        </Link>
      </PlanDayShell>
    );
  }
  if (day.error) {
    return (
      <PlanDayShell>
        <PlanLoadError onRetry={day.retry} />
      </PlanDayShell>
    );
  }
  if (!session || !preview) {
    return <ProfileSectionSpinner label={t("loading")} />;
  }

  const days = preview.days;
  const planDay = days[index];
  const steps = session.steps;
  const progress = dayStepProgress(plan, index, steps);
  const mistakesCount = day.questionsFor(dayMistakes(plan, index)).length;
  const hasMistakes = mistakesCount > 0;
  const dayLabel = t("dayLabel", { n: index + 1 });
  const dayDone = !!planDay && isDayDone(plan, planDay);
  const header = (
    <>
      {/* A finished day has its name on the green board (`PlanDayDone`). */}
      {dayDone ? (
        <PlanBackButton href="/plan">{t("backToPlan")}</PlanBackButton>
      ) : (
        <PlanDayHeader
          index={index}
          dayCount={plan.dayCount}
          date={planDay ? shownDay(plan, planDay) : plannedDay(plan, index)}
          doneSteps={progress.done}
          totalSteps={progress.total}
          minutes={planDay?.minutes}
        />
      )}
      <PlanUpdatedNotice
        days={day.updatedDays.filter((d) => d === index)}
        className="mt-4"
      />
    </>
  );

  if (dayStatus(plan, days, index, today) === "locked") {
    return (
      <PlanDayPage className="space-y-6">
        {header}
        <p className="text-base text-fg-muted">{t("dayLocked")}</p>
        {planDay && <PlanTopicList day={planDay} />}
      </PlanDayPage>
    );
  }

  const reviewIndex = steps.findIndex((s) => s.kind === "review");
  /** Opens step `i` (`review` = the day's mistakes round), noting how. */
  const startStep = (i: number, via: "flow" | "list") => {
    openedVia.current = via;
    open(steps[i]?.kind === "review" ? MISTAKES : i);
  };
  const openMistakesRound = () => {
    openedVia.current = "list";
    open(MISTAKES);
  };
  const stepLabel = (step: PlanDayStep) => {
    const lesson = step.lessonId
      ? day.lessonById.get(step.lessonId)
      : undefined;
    // The first thing the lesson teaches: two parts of one topic in a row would read the same.
    if (lesson) {
      const [firstCard] = day.cardsByLesson.get(lesson.id) ?? [];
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
      nextLabel: next == null ? null : stepLabel(steps[next]),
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

  if (active === MISTAKES) {
    return (
      <PlanMistakesRound
        mistakeIds={dayMistakes(plan, index)}
        questionsFor={day.questionsFor}
        dayLabel={dayLabel}
        headingRef={headingRef}
        flow={flowAfter(reviewIndex, false)}
        onAnswered={onMistakeAnswer}
        // Also reached from a failed day exam: the round counts as the day's
        // mistakes step either way, and the flow then leads back to the exam.
        onDone={() => {
          if (reviewIndex !== -1) {
            markStepDone(index, reviewIndex, openedVia.current);
          }
        }}
        onClose={() => close()}
      />
    );
  }

  const activeStep =
    typeof active === "number" && !lockedStep ? steps[active] : undefined;
  if (activeStep && typeof active === "number") {
    const lesson = activeStep.lessonId
      ? day.lessonById.get(activeStep.lessonId)
      : undefined;
    return (
      <PlanStepRunner
        key={active}
        step={activeStep}
        lesson={lesson}
        cards={lesson ? day.cardsByLesson.get(lesson.id) : undefined}
        questions={day.questionsOf(activeStep)}
        categoryId={plan.categoryId}
        headingRef={headingRef}
        resumeKey={resumeKeyOf(active)}
        tracking={{
          day: index + 1,
          step: active + 1,
          days: plan.dayCount,
          mode,
        }}
        flow={flowAfter(active, hasMistakes)}
        onDone={() => markStepDone(index, active, openedVia.current)}
        onAnswered={onLessonAnswer}
        // Only a passed test closes the step; its wrong answers join the
        // day's mistakes either way.
        onTestResult={(result, wrongIds) =>
          recordTest(index, active, result, wrongIds)
        }
        onFixMistakes={openMistakesRound}
        repeatFor={repeatFor}
        onClose={() => close()}
      />
    );
  }

  const extraStep = openExtraStep(plan, { index, steps });
  // The next step: the day flow's next one; after the day exam, the day's
  // extra round (the plan's final part) is the default, skip stays possible.
  const nextStep =
    flowNextStep(plan, index, steps, -1, hasMistakes) ?? extraStep ?? undefined;
  const extra =
    extraStep == null
      ? null
      : {
          count: steps[extraStep].questionCount,
          onStart: () => open(extraStep),
        };
  // Older mistakes (signed in) are suggested on the finished day, not as a step.
  const trainerDue =
    user?.trainer?.find((row) => row.categoryId === plan.categoryId)?.dueNow ??
    0;
  const showMistakesBanner = hasMistakes && !dayDone && reviewIndex === -1;

  const stepList = (
    <PlanStepList
      plan={plan}
      dayIndex={index}
      steps={steps}
      lessonById={day.lessonById}
      cardsByLesson={day.cardsByLesson}
      nextStep={nextStep}
      isOpen={(i) => isStepOpen(plan, index, steps, i)}
      mistakesCount={mistakesCount}
      onStart={(i) => startStep(i, "list")}
      onMistakes={openMistakesRound}
      hasResume={(i) => {
        const key = resumeKeyOf(i);
        return !!key && hasStepResume(key);
      }}
    />
  );

  return (
    <PlanDayPage className="space-y-6">
      {header}
      {dayDone && (
        <PlanDayDone
          plan={plan}
          days={days}
          day={planDay}
          today={today}
          mistakesCount={mistakesCount}
          extra={extra}
          trainerDue={trainerDue}
        >
          {/* Open, not folded: people come back to a finished day to repeat its lessons. */}
          <PlanFoldCard>
            <div className="flex min-h-12 items-center gap-3 px-4 text-sm">
              <h2 className="flex-1 font-semibold text-fg">{t("daySteps")}</h2>
              <span className="tabular-nums text-fg-muted">
                {`${progress.done} / ${progress.total}`}
              </span>
            </div>
            {stepList}
          </PlanFoldCard>
        </PlanDayDone>
      )}
      {/* Days without a mistakes step (day 1): the round stays reachable here. */}
      {showMistakesBanner && (
        <section className="flex flex-col gap-3 rounded-card border border-warning bg-warning-soft p-4 sm:flex-row sm:items-center">
          <p className="flex-1 text-sm text-fg">
            {t("dayMistakesBody", { count: mistakesCount })}
          </p>
          <button
            type="button"
            onClick={openMistakesRound}
            className={`h-11 shrink-0 px-5 text-sm ${outlinePillBase}`}
          >
            {t("fixDayMistakes")}
          </button>
        </section>
      )}
      {!dayDone && <PlanFoldCard>{stepList}</PlanFoldCard>}
    </PlanDayPage>
  );
}
