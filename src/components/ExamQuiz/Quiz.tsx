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
import ExamFooter from "../ExamFooter/ExamFooter";
import ExamHeader from "../ExamHeader/ExamHeader";
import ExamRetryModal from "../Modals/ExamRetryModal/ExamRetryModal";
import ExamSuccessModal from "../Modals/ExamSucessModal/ExamSucessModal";
import ExamAnswerButtons from "./ExamAnswerButtons";
import ExamAutoAdvanceCheckbox from "./ExamAutoAdvanceCheckbox";
import ExamQuestionContent from "./ExamQuestionContent";
import ExamImagePreloader from "./ExamImagePreloader";
import ExamReview from "./ExamReview";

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
  // null = closed; "back" = Back was pressed; otherwise the link target.
  const [leaveTarget, setLeaveTarget] = useState<string | null>(null);
  const running =
    !exam.examEnded && !reviewing && exam.score + exam.mistake > 0;
  const guard = usePlanLeaveGuard(running, () => setLeaveTarget("back"));
  const stay = useCallback(() => setLeaveTarget(null), []);
  const leave = () => {
    const target = leaveTarget;
    setLeaveTarget(null);
    guard.leave(() => {
      if (target === "back") window.history.back();
      else if (target) router.push(target);
    });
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
      <div className="shrink-0 p-3 sm:p-4">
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
            setLeaveTarget("/");
          }}
        />
      </div>

      <div
        className={`flex flex-1 flex-col min-h-0 overflow-hidden ${exam.isSwipeEnabled ? "select-none" : ""}`}
        style={exam.isSwipeEnabled ? { touchAction: "pan-y" } : undefined}
        {...(exam.isSwipeEnabled ? exam.swipe.handlers : {})}
      >
        <ExamQuestionContent
          question={q}
          direction={nav.direction}
          dragOffset={exam.swipe.dragOffset}
          isSwipeEnabled={false}
          swipeHandlers={{}}
        />

        <ExamAutoAdvanceCheckbox
          checked={exam.autoAdvance}
          onChange={exam.handleAutoAdvanceChange}
        />

        <ExamAnswerButtons
          answers={answers}
          selectedAnswer={selectedAnswer}
          correctAnswer={q.correct_answer}
          selectedCorrect={exam.selectedCorrect}
          onSelect={exam.handleSelect}
        />
      </div>

      <div className="shrink-0">
        <ExamFooter showPrevious={nav.prev} showNext={nav.next} />
      </div>

      {examFailed && !reviewing && (
        <ExamRetryModal
          handleRestart={exam.handleRestart}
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
        (exam.finishResult || !attemptId) && (
          <ExamSuccessModal
            handleRestart={exam.handleRestart}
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
        open={leaveTarget != null}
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
