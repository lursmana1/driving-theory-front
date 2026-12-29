"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { useAuth } from "@/contexts/UserContext";
import { usePlanDayRun } from "@/utills/helpers/hooks/usePlanDayRun";
import { useStudyDay } from "@/utills/helpers/hooks/useStudyDay";
import { usePlanDayNav } from "@/utills/helpers/hooks/usePlanDayNav";
import {
  dayStatus,
  flowNextStep,
  isDayDone,
  isStepOpen,
  openExtraStep,
  plannedDay,
  shownDay,
} from "@/utills/helpers/studyPlanProgress";
import { outlinePillBase } from "@/layoutComponents/Header/headerStyles";
import { ProfileSectionSpinner } from "@/components/Profile/ProfileSectionSpinner";
import { PlanTopicList } from "./PlanTopicList";
import { PlanDayHeader } from "./PlanDayHeader";
import { PlanStepList } from "./PlanStepList";
import { PlanStepRunner } from "./PlanStepRunner";
import { PlanMistakesRound } from "./PlanMistakesRound";
import { PlanDayDone } from "./PlanDayDone";
import { PlanDayPage, PlanDayShell } from "./PlanDayLayout";
import {
  PlanBackButton,
  PlanLoadError,
  PlanUpdatedNotice,
} from "./PlanPrimitives";
import { PlanFoldCard } from "./PlanFold";

type PlanDayClientProps = {
  index: number;
};

/**
 * `/plan/day/[index]`: the day's path, or the open step on top of it. The
 * open step is `?step=<i>` / `?step=mistakes` (old links: `?fix=1`), so the
 * phone's Back closes it. Steps open in order, and a finished step leads
 * straight into the next one (the day flow).
 */
export default function PlanDayClient({ index }: PlanDayClientProps) {
  const t = useTranslations("StudyPlan");
  const { user } = useAuth();
  const today = useStudyDay();
  const { active, open, close, headingRef } = usePlanDayNav();
  const { store, day, run, startStep, openMistakesRound } = usePlanDayRun(
    index,
    { active, open, close },
  );
  const { plan, ready, unreachable, retry } = store;
  const { preview } = day;

  // No plan at all (a guest who opened a day link): the picker is on /plan.
  const router = useRouter();
  const noPlan = ready && !unreachable && !plan;
  useEffect(() => {
    if (noPlan) router.replace("/plan");
  }, [noPlan, router]);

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
  if (!run || !preview) {
    return <ProfileSectionSpinner label={t("loading")} />;
  }

  const days = preview.days;
  const planDay = days[index];
  const { steps, progress, mistakesCount } = run;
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

  if (run.openMistakes) {
    return (
      <PlanMistakesRound
        {...run.openMistakes}
        dayLabel={dayLabel}
        headingRef={headingRef}
        onClose={() => close()}
      />
    );
  }
  if (run.openStep) {
    return (
      <PlanStepRunner
        key={active}
        {...run.openStep}
        headingRef={headingRef}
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
  const showMistakesBanner = hasMistakes && !dayDone && !run.hasReviewStep;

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
      hasResume={run.hasResume}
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
