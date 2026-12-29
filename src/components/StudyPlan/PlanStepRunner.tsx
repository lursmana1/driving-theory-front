"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { PlanOpenStep } from "@/utills/helpers/hooks/usePlanDayRun";
import { signGroupHref } from "@/CONSTS/signGroups";
import { SUBJECT_SIGN_GROUP } from "@/CONSTS/studyPlan";
import { usePlanLeaveGuard } from "@/utills/helpers/hooks/usePlanLeaveGuard";
import { getSubjectName } from "@/CONSTS/subjects";
import { PlanQuizRunner } from "./PlanQuizRunner";
import { PlanLessonRunner } from "./PlanLessonRunner";
import { PlanDayTest } from "./PlanDayTest";
import { PlanConfirmSheet } from "./PlanPrimitives";
import { PlanDayPage, PlanStepHeader } from "./PlanDayLayout";
import { PlanStepNext } from "./PlanStepNext";
import { STEP_LABEL } from "./planSteps";

type PlanStepRunnerProps = PlanOpenStep & {
  headingRef: React.Ref<HTMLHeadingElement>;
  onClose: () => void;
};

/**
 * One open step of a plan day: a lesson, a quiz round or the day exam, then
 * the flow screen. Mounted per step (`key`), so "finished" and the exam's
 * leave guard start fresh with every step.
 */
export function PlanStepRunner({
  step,
  lesson,
  cards,
  questions,
  categoryId,
  headingRef,
  resumeKey,
  tracking,
  flow,
  onDone,
  onAnswered,
  onTestResult,
  onFixMistakes,
  repeatFor,
  onClose,
}: PlanStepRunnerProps) {
  const t = useTranslations("StudyPlan");
  const locale = useLocale();
  const [finished, setFinished] = useState(false);
  /** A running day test: Back and the step's back button ask first. */
  const [testRunning, setTestRunning] = useState(false);
  const [confirmLeave, setConfirmLeave] = useState(false);
  const guard = usePlanLeaveGuard(testRunning, () => setConfirmLeave(true));

  const finish = () => {
    onDone();
    setFinished(true);
  };
  const requestClose = () => {
    if (testRunning) setConfirmLeave(true);
    else onClose();
  };
  const stepName = t(STEP_LABEL[step.kind]);
  const dayLabel = t("dayLabel", { n: tracking.day });
  const signGroup = lesson ? SUBJECT_SIGN_GROUP[lesson.subjectId] : undefined;
  const signsHref = signGroup != null ? signGroupHref(signGroup) : undefined;

  /** What fills the page under the header: the step's runner, then the flow screen. */
  const renderBody = () => {
    if (finished) {
      return (
        <PlanStepNext
          finished={step.kind === "learn" ? "learn" : "step"}
          {...flow}
        />
      );
    }
    if (step.kind === "test") {
      return (
        <PlanDayTest
          categoryId={categoryId}
          questions={questions}
          onResult={onTestResult}
          onBack={onClose}
          onRunningChange={setTestRunning}
          onFixMistakes={onFixMistakes}
          repeatFor={repeatFor}
        />
      );
    }
    if (cards) {
      return (
        <PlanLessonRunner
          signsHref={signsHref}
          cards={cards}
          questions={questions}
          onFinish={finish}
          onAnswered={onAnswered}
          resumeKey={resumeKey}
          tracking={tracking}
        />
      );
    }
    const signsLink = signsHref && (
      <Link
        href={signsHref}
        target="_blank"
        className="inline-flex text-sm font-medium text-accent hover:underline"
      >
        {t("signsLink")} ↗
      </Link>
    );
    return (
      <PlanQuizRunner
        questions={questions}
        onFinish={finish}
        onAnswered={onAnswered}
        resumeKey={resumeKey}
        tracking={tracking}
        intro={signsLink || undefined}
      />
    );
  };

  return (
    <PlanDayPage>
      <PlanStepHeader
        backLabel={dayLabel}
        onBack={requestClose}
        title={lesson ? getSubjectName(lesson.subjectId, locale) : stepName}
        headingRef={headingRef}
      />
      {renderBody()}
      <PlanConfirmSheet
        open={confirmLeave}
        title={t("testLeaveTitle")}
        body={t("testLeaveBody")}
        stayLabel={t("testLeaveStay")}
        leaveLabel={t("testLeaveGo")}
        onStay={() => setConfirmLeave(false)}
        onLeave={() => guard.leave(onClose)}
      />
    </PlanDayPage>
  );
}
