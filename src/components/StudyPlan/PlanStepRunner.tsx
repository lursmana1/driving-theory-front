"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type {
  DayTestResult,
  LessonCard,
  PlanDayStep,
  PlanLesson,
} from "@/lib/types/studyPlan";
import type { ExamQuestion } from "@/lib/types/exam";
import type { PlanStepTracking } from "@/utills/helpers/hooks/usePlanStepProgress";
import { signGroupHref } from "@/CONSTS/signGroups";
import { SUBJECT_SIGN_GROUP } from "@/CONSTS/studyPlan";
import { usePlanLeaveGuard } from "@/utills/helpers/hooks/usePlanLeaveGuard";
import { getSubjectName } from "@/CONSTS/subjects";
import { PlanQuizRunner } from "./PlanQuizRunner";
import { PlanLessonRunner } from "./PlanLessonRunner";
import { PlanDayTest } from "./PlanDayTest";
import { PlanConfirmSheet } from "./PlanPrimitives";
import { PlanDayPage, PlanStepHeader } from "./PlanDayLayout";
import { PlanStepNext, type PlanFlow } from "./PlanStepNext";
import type { PlanRepeatAdvice } from "./PlanDayTestResult";
import { STEP_LABEL } from "./planSteps";

type PlanStepRunnerProps = {
  step: PlanDayStep;
  /** The step's lesson (learn steps): its title and the signs page it links. */
  lesson?: PlanLesson;
  cards?: LessonCard[];
  questions: ExamQuestion[];
  categoryId: number;
  headingRef: React.Ref<HTMLHeadingElement>;
  resumeKey?: string;
  /** Day / step for analytics; `day` also names the back button. */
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
