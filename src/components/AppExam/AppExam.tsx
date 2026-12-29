"use client";

import { Suspense, useState } from "react";
import { useTranslations } from "next-intl";
import type { FetchExamClientResult } from "@/api/examAttempts";
import { AppCloseButton, AppScreenTop } from "@/components/AppParts/AppScreen";
import { AppConfirmSheet } from "@/components/AppParts/AppConfirmSheet";
import { AppPhoto } from "@/components/AppParts/AppPhoto";
import { AppQuestion } from "@/components/AppParts/AppQuestion";
import ExamCountDown from "@/components/ExamCountDown/ExamCountDown";
import ExamImagePreloader from "@/components/ExamQuiz/ExamImagePreloader";
import { PlanStepFinished } from "@/components/StudyPlan/PlanStepFinished";
import { EXAM_DURATION_SECONDS } from "@/CONSTS/QuizExamConstats";
import { useExamQuiz } from "@/utills/helpers/hooks/exam";
import { usePlanLeaveGuard } from "@/utills/helpers/hooks/usePlanLeaveGuard";
import { AppExamBar } from "./AppExamBar";
import { AppExamMarks } from "./AppExamMarks";
import { AppExamResult } from "./AppExamResult";
import { AppExamReview } from "./AppExamReview";

type AppExamProps = {
  exam: FetchExamClientResult;
  onRestart: () => void;
  onLeave: () => void;
};

/** A running exam in the app: one question per screen, then the result over it. Key it by the exam. */
export function AppExam({ exam, onRestart, onLeave }: AppExamProps) {
  const { questions, attemptId, endDate, createdAt, examRules } = exam;
  const t = useTranslations("Exam");
  const tA11y = useTranslations("A11y");
  const tTickets = useTranslations("AppTickets");
  const session = useExamQuiz(
    questions,
    attemptId,
    endDate,
    onRestart,
    examRules,
    createdAt,
    { staysOnMistake: true },
  );
  /** Which of the mistakes is open for a look, once the exam is over. */
  const [reviewed, setReviewed] = useState<number | null>(null);
  const [confirmingLeave, setConfirmingLeave] = useState(false);

  const { q, nav, numberStates, examEnded } = session;
  // Android's back button asks first, once there is something to lose.
  const running = !examEnded && session.score + session.mistake > 0;
  const guard = usePlanLeaveGuard(running, () => setConfirmingLeave(true));
  const leave = () => {
    setConfirmingLeave(false);
    guard.leave(onLeave);
  };
  if (!q) return null;

  const state = numberStates[nav.index];
  const isGraded = state === "correct" || state === "wrong";
  const status = isGraded
    ? tA11y("questionState", { number: nav.index + 1, state })
    : "";
  // The last answer of a saved exam is still on its way to the server.
  const showResult =
    session.examFailed ||
    (session.examFinished && (!attemptId || !!session.finishResult));

  return (
    <>
      {/* Opened from a study plan step: it counts once the exam has ended. */}
      <Suspense fallback={null}>
        <PlanStepFinished finished={examEnded} />
      </Suspense>
      <ExamImagePreloader
        questions={session.safeQuestions}
        currentIndex={nav.index}
      />

      <div inert={showResult} className="flex min-h-0 flex-1 flex-col">
        <AppScreenTop>
          <AppCloseButton
            label={t("leaveGo")}
            onClick={() => (running ? setConfirmingLeave(true) : onLeave())}
          />
          <AppExamMarks states={numberStates} current={nav.index} />
          <ExamCountDown
            key={session.timerRestartKey}
            initialSeconds={EXAM_DURATION_SECONDS}
            endDate={endDate}
            createdAt={createdAt}
            paused={examEnded}
            onTimeUp={session.handleTimeUp}
            className="shrink-0 font-bold tabular-nums"
          />
        </AppScreenTop>
        <AppQuestion
          key={q.id}
          question={q}
          photo={
            !!q.hasImg && q.img && <AppPhoto src={q.img} alt={q.question} />
          }
          picked={session.selectedAnswer}
          pickedIsCorrect={session.selectedCorrect}
          onPick={session.handleSelect}
          status={status}
          direction={nav.direction}
          onPrev={nav.index > 0 ? nav.prev : undefined}
          onNext={nav.index < numberStates.length - 1 ? nav.next : undefined}
        />
        <AppExamBar session={session} />
      </div>

      {showResult && (
        <AppExamResult
          session={session}
          isGuest={!attemptId}
          onReview={setReviewed}
          onLeave={onLeave}
        />
      )}
      {reviewed != null && (
        <AppExamReview
          mistakes={session.wrongQuestions}
          first={reviewed}
          onClose={() => setReviewed(null)}
        />
      )}
      <AppConfirmSheet
        open={confirmingLeave}
        title={t("leaveTitle")}
        text={t("leaveBody")}
        stay={{
          label: t("leaveStay"),
          onClick: () => setConfirmingLeave(false),
        }}
        leave={{ label: t("leaveGo"), onClick: leave }}
        closeLabel={tTickets("close")}
      />
    </>
  );
}
