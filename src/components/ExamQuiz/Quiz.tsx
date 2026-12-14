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
import ExamHeader from "../ExamHeader/ExamHeader";
import ExamRetryModal from "../Modals/ExamRetryModal/ExamRetryModal";
import ExamSuccessModal from "../Modals/ExamSucessModal/ExamSucessModal";
import ExamAnswerButtons from "./ExamAnswerButtons";
import ExamAutoAdvanceCheckbox from "./ExamAutoAdvanceCheckbox";
import ExamQuestionContent from "./ExamQuestionContent";
import ExamQuestionNav from "./ExamQuestionNav";
import ExamQuestionPane from "./ExamQuestionPane";
import ExamImagePreloader from "./ExamImagePreloader";
import ExamReview from "./ExamReview";
import ExamSkippedButton from "./ExamSkippedButton";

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
  // reload and the logo link ask first (the plan's day exam does the same).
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

  const {
    q,
    answers,
    selectedAnswer,
    nav,
    examFinished,
    examFailed,
    examEnded,
  } = exam;
  const isFirst = nav.index === 0;
  const isLast = nav.index === exam.safeQuestions.length - 1;

  return (
    <div className="relative flex flex-1 flex-col min-h-0 overflow-hidden bg-stage">
      {/* Opened from a study plan step: it counts once the exam has ended. */}
      <Suspense fallback={null}>
        <PlanStepFinished finished={examEnded} />
      </Suspense>
      <ExamImagePreloader
        questions={exam.safeQuestions}
        currentIndex={nav.index}
      />
      <div className="shrink-0 px-3 py-2 sm:px-4 sm:py-4">
        <ExamHeader
          timeLabel={
            <ExamCountDown
              key={exam.timerRestartKey}
              initialSeconds={EXAM_DURATION_SECONDS}
              endDate={endDate}
              createdAt={createdAt}
              paused={examEnded}
              onTimeUp={exam.handleTimeUp}
            />
          }
          currentQuestion={nav.index + 1}
          totalQuestions={examRules.totalQuestions}
          correct={exam.score}
          mistakes={exam.mistake}
          questionId={q.id}
          onLogoClick={(event) => {
            if (!running) return;
            event.preventDefault();
            setConfirmingLeave(true);
          }}
        />
      </div>

      <ExamQuestionPane
        questionId={q.id}
        direction={nav.direction}
        onPrev={isFirst ? undefined : nav.prev}
        onNext={isLast ? undefined : nav.next}
        footer={
          <div className="flex flex-wrap items-center justify-between gap-x-3 px-3 py-2 sm:px-4">
            <ExamAutoAdvanceCheckbox
              checked={exam.autoAdvance}
              onChange={exam.handleAutoAdvanceChange}
              className="w-fit"
            />
            <ExamSkippedButton
              states={exam.numberStates}
              current={nav.index}
              onSelect={nav.goTo}
            />
          </div>
        }
      >
        <ExamQuestionContent question={q} />
        <ExamAnswerButtons
          answers={answers}
          selectedAnswer={selectedAnswer}
          correctAnswer={q.correct_answer}
          selectedCorrect={exam.selectedCorrect}
          onSelect={exam.handleSelect}
        />
      </ExamQuestionPane>

      {examEnded && exam.resultClosed && (
        <div className="shrink-0 px-3 pb-2 sm:px-4">
          <button
            type="button"
            onClick={exam.openResult}
            className="h-12 w-full rounded-control bg-accent text-sm font-semibold text-on-accent transition-colors hover:bg-accent-strong"
          >
            {t("reviewDone")}
          </button>
        </div>
      )}

      <ExamQuestionNav
        states={exam.numberStates}
        current={nav.index}
        onPrev={nav.prev}
        onNext={nav.next}
        onSelect={nav.goTo}
      />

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
