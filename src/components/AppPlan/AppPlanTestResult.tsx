"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { AppExamNumbers } from "@/components/AppExam/AppExamNumbers";
import { AppCloseButton, AppScreenTop } from "@/components/AppParts/AppScreen";
import { PlanTopicSign } from "@/components/StudyPlan/PlanTopicSign";
import { useDayTestAdvice } from "@/components/StudyPlan/useDayTestAdvice";
import { examCtaPillBase } from "@/layoutComponents/Header/headerStyles";
import { examQuestionStates } from "@/utills/helpers/examQuestionStates";
import type { PlanRepeatAdvice } from "@/utills/helpers/hooks/usePlanDayRun";
import type { PlanDayTestSession } from "@/utills/helpers/hooks/usePlanDayTest";

type AppPlanTestResultProps = {
  session: PlanDayTestSession;
  repeat: PlanRepeatAdvice;
  /** Opens a mistake by its place in `reviewItems`. */
  onReview: (mistake: number) => void;
  onFixMistakes: () => void;
  onClose: () => void;
};

/** The graded day exam: passed or not, every answer, what helps now. */
export function AppPlanTestResult({
  session,
  repeat,
  onReview,
  onFixMistakes,
  onClose,
}: AppPlanTestResultProps) {
  const t = useTranslations("StudyPlan");
  const tClose = useTranslations("AppTickets")("close");
  const titleRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => titleRef.current?.focus({ preventScroll: true }), []);

  const { correct, total, allowed, questions, answers, reviewItems } = session;
  const { mistakes, passed, advice, weakTopic, actions } = useDayTestAdvice({
    correct,
    total,
    allowed,
    reviewCount: reviewItems.length,
    onReview: () => onReview(0),
    onRetry: session.start,
    onFixMistakes,
    repeat,
    onBack: onClose,
  });

  /** A tap on a red number opens that mistake. */
  const openMistake = (index: number) =>
    onReview(
      reviewItems.findIndex(
        ({ question }) => question.id === questions[index].id,
      ),
    );

  return (
    <div className="flex min-h-0 flex-1 animate-app-page flex-col">
      <div
        className={`shrink-0 pb-5 text-on-hero ${passed ? "bg-hero-done" : "bg-hero-failed"}`}
      >
        <AppScreenTop>
          <AppCloseButton label={tClose} onClick={onClose} />
        </AppScreenTop>
        <div className="px-4">
          <p className="text-3xl font-semibold tabular-nums">
            <span className="text-6xl leading-none font-bold">{correct}</span>{" "}
            {`/ ${total}`}
          </p>
          <h2
            ref={titleRef}
            tabIndex={-1}
            className="mt-2 text-xl font-bold outline-none"
          >
            {t(passed ? "testPassed" : "testFailed")}
          </h2>
          <p className="mt-1 text-sm tabular-nums">
            {t("testMistakesLine", { mistakes, allowed })}
          </p>
        </div>
      </div>

      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-5">
        {advice && (
          <p className="text-body leading-snug text-fg-muted">{advice}</p>
        )}
        {weakTopic && (
          <p className="flex items-center gap-3 text-sm font-semibold">
            <PlanTopicSign subjectId={weakTopic.subjectId} size="tile" />
            {t("testWeakTopic", {
              topic: weakTopic.name,
              count: weakTopic.mistakes,
            })}
          </p>
        )}
        <AppExamNumbers
          states={examQuestionStates(questions, answers, {})}
          canOpen={(state) => state === "wrong"}
          onOpen={openMistake}
        />
      </div>

      <div className="flex shrink-0 flex-col gap-2 px-4 pt-2 pb-safe-bar">
        {actions.map(({ label, onClick }, i) => (
          <button
            key={label}
            type="button"
            onClick={onClick}
            className={`h-12 active:scale-98 ${i === 0 ? examCtaPillBase : "rounded-control bg-surface-strong font-semibold"}`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
