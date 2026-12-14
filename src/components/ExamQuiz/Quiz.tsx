"use client";

import { Suspense, useCallback, useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { PlanStepFinished } from "@/components/StudyPlan/PlanStepFinished";
import { PlanConfirmSheet } from "@/components/StudyPlan/PlanPrimitives";
import type { ExamQuestion } from "@/lib/types/exam";
import type { CategoryExamRules } from "@/CONSTS/categories";
import { EXAM_DURATION_SECONDS } from "@/CONSTS/QuizExamConstats";
import { useExamQuiz } from "@/utills/helpers/hooks/exam";
import { usePlanLeaveGuard } from "@/utills/helpers/hooks/usePlanLeaveGuard";

import ExamCountDown from "../ExamCountDown/ExamCountDown";
import ExamRetryModal from "../Modals/ExamRetryModal/ExamRetryModal";
import ExamSuccessModal from "../Modals/ExamSucessModal/ExamSucessModal";
import ExamBottomBar from "./ExamBottomBar";
import ExamImagePreloader from "./ExamImagePreloader";
import ExamQuestionView from "./ExamQuestionView";
import ExamReview from "./ExamReview";
import ExamTopBar from "./ExamTopBar";

type ExamQuizProps = {
  questions: ExamQuestion[];
  attemptId?: number | null;
  endDate?: string | null;
  createdAt?: string | null;
  examRules: CategoryExamRules;
  onRestart?: () => void;
};

export default function ExamQuiz({
  questions,
  attemptId = null,
  endDate = null,
  createdAt = null,
  examRules,
  onRestart,
}: ExamQuizProps) {
  const [reviewing, setReviewing] = useState(false);
  const exam = useExamQuiz(
    questions,
    attemptId,
    endDate,
    onRestart,
    examRules,
    createdAt,
  );
  const t = useTranslations("Exam");
  const router = useRouter();
  // Leave guard: once an answer is given and until the exam ends, Back,
  // reload and the ✕ ask first (the plan's day exam does the same).
  // Leaving always goes to the main page: an exam opened straight from a link
  // has no previous page to go back to.
  const [confirmingLeave, setConfirmingLeave] = useState(false);
  const running =
    !exam.examEnded && !reviewing && exam.score + exam.mistake > 0;
  const guard = usePlanLeaveGuard(running, () => setConfirmingLeave(true));
  const stay = useCallback(() => setConfirmingLeave(false), []);
  const leave = () => {
    setConfirmingLeave(false);
    guard.leave(() => router.replace("/"));
  };

  if (!exam.safeQuestions.length || !exam.q) return null;

  if (reviewing && exam.wrongQuestions.length > 0) {
    return (
      <ExamReview
        items={exam.wrongQuestions}
        onDone={() => setReviewing(false)}
      />
    );
  }

  const { q, nav, examFinished, examFailed, examEnded } = exam;

  return (
    <div className="relative flex flex-1 flex-col min-h-0 overflow-hidden bg-surface text-fg">
      {/* Opened from a study plan step: it counts once the exam has ended. */}
      <Suspense fallback={null}>
        <PlanStepFinished finished={examEnded} />
      </Suspense>
      <ExamImagePreloader
        questions={exam.safeQuestions}
        currentIndex={nav.index}
      />
      <ExamTopBar
        states={exam.numberStates}
        current={nav.index}
        onSelect={nav.goTo}
        timer={
          <ExamCountDown
            key={exam.timerRestartKey}
            initialSeconds={EXAM_DURATION_SECONDS}
            endDate={endDate}
            createdAt={createdAt}
            paused={examEnded}
            onTimeUp={exam.handleTimeUp}
          />
        }
        onLeave={() => (running ? setConfirmingLeave(true) : router.push("/"))}
      />

      <ExamQuestionView key={q.id} exam={exam} />

      {examEnded && exam.resultClosed && (
        <div className="flex shrink-0 justify-center px-3 pb-2">
          <button
            type="button"
            onClick={exam.openResult}
            className="h-12 w-full rounded-control bg-accent text-sm font-semibold text-on-accent transition-colors hover:bg-accent-strong sm:max-w-md"
          >
            {t("reviewDone")}
          </button>
        </div>
      )}

      <ExamBottomBar exam={exam} />

      {examFailed && !reviewing && !exam.resultClosed && (
        <ExamRetryModal
          handleRestart={exam.handleRestart}
          onClose={exam.closeResult}
          mistake={exam.mistake}
          finishResult={exam.finishResult}
          elapsedSeconds={exam.elapsedSeconds}
          onReview={() => setReviewing(true)}
          reviewCount={exam.wrongQuestions.length}
          reviewReady={exam.reviewReady}
          isGuest={!attemptId}
        />
      )}

      {examFinished &&
        !examFailed &&
        !reviewing &&
        !exam.resultClosed &&
        (exam.finishResult || !attemptId) && (
          <ExamSuccessModal
            handleRestart={exam.handleRestart}
            onClose={exam.closeResult}
            passed={
              exam.finishResult?.passed ?? exam.score >= examRules.passScore
            }
            durationSeconds={exam.finishResult?.durationSeconds ?? 0}
            elapsedSeconds={exam.elapsedSeconds}
            correctCount={exam.score}
            totalCount={exam.safeQuestions.length}
            onReview={() => setReviewing(true)}
            reviewCount={exam.wrongQuestions.length}
            reviewReady={exam.reviewReady}
            isGuest={!attemptId}
          />
        )}

      <PlanConfirmSheet
        open={confirmingLeave}
        title={t("leaveTitle")}
        body={t("leaveBody")}
        stayLabel={t("leaveStay")}
        leaveLabel={t("leaveGo")}
        onStay={stay}
        onLeave={leave}
      />
    </div>
  );
}
