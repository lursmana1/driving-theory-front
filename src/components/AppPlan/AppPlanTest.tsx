"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AppExamReview } from "@/components/AppExam/AppExamReview";
import { AppConfirmSheet } from "@/components/AppParts/AppConfirmSheet";
import { AppFacts } from "@/components/AppParts/AppFacts";
import { AppCloseButton, AppScreenTop } from "@/components/AppParts/AppScreen";
import { examCtaPillBase } from "@/layoutComponents/Header/headerStyles";
import type { PlanOpenStep } from "@/utills/helpers/hooks/usePlanDayRun";
import {
  usePlanDayTest,
  type PlanDayTestSession,
} from "@/utills/helpers/hooks/usePlanDayTest";
import { usePlanLeaveGuard } from "@/utills/helpers/hooks/usePlanLeaveGuard";
import { AppPlanTestResult } from "./AppPlanTestResult";
import { AppPlanTestRun } from "./AppPlanTestRun";

type AppPlanTestProps = Pick<
  PlanOpenStep,
  "categoryId" | "questions" | "onTestResult" | "onFixMistakes" | "repeatFor"
> & { onClose: () => void };

/** The day exam in the app: what waits, one question per screen, the result. `usePlanDayTest` has its rules. */
export function AppPlanTest({
  categoryId,
  questions,
  onTestResult,
  onFixMistakes,
  repeatFor,
  onClose,
}: AppPlanTestProps) {
  const t = useTranslations("StudyPlan");
  const tClose = useTranslations("AppTickets")("close");
  const session = usePlanDayTest({
    categoryId,
    questions,
    onResult: onTestResult,
  });
  /** Which of the mistakes is open for a look, once the exam is over. */
  const [reviewed, setReviewed] = useState<number | null>(null);
  const [confirmingLeave, setConfirmingLeave] = useState(false);
  // Android's back button asks first while the clock runs.
  const guard = usePlanLeaveGuard(session.phase === "running", () =>
    setConfirmingLeave(true),
  );
  const leave = () => {
    setConfirmingLeave(false);
    guard.leave(onClose);
  };

  const renderPhase = () => {
    switch (session.phase) {
      case "intro":
        return <TestIntro session={session} onClose={onClose} />;
      case "running":
        return (
          <AppPlanTestRun
            session={session}
            onClose={() => setConfirmingLeave(true)}
          />
        );
      default:
        return (
          <AppPlanTestResult
            session={session}
            repeat={repeatFor(session.wrongQuestions)}
            onReview={setReviewed}
            onFixMistakes={onFixMistakes}
            onClose={onClose}
          />
        );
    }
  };

  return (
    <>
      {renderPhase()}
      {reviewed != null && (
        <AppExamReview
          mistakes={session.reviewItems}
          first={reviewed}
          onClose={() => setReviewed(null)}
        />
      )}
      <AppConfirmSheet
        open={confirmingLeave}
        title={t("testLeaveTitle")}
        text={t("testLeaveBody")}
        stay={{
          label: t("testLeaveStay"),
          onClick: () => setConfirmingLeave(false),
        }}
        leave={{ label: t("testLeaveGo"), onClick: leave }}
        closeLabel={tClose}
      />
    </>
  );
}

type TestIntroProps = { session: PlanDayTestSession; onClose: () => void };

/** The clock starts with a tap, not by surprise after the last lesson. */
function TestIntro({ session, onClose }: TestIntroProps) {
  const t = useTranslations("StudyPlan");
  const tClose = useTranslations("AppTickets")("close");
  const facts = [
    { value: session.total, unit: t("questionsUnit") },
    { value: session.minutes, unit: t("testMinutes") },
    { value: session.allowed, unit: t("testMistakesUnit") },
  ];

  return (
    <>
      <AppScreenTop>
        <AppCloseButton label={tClose} onClick={onClose} />
        <h2 className="text-lg font-bold">{t("stepTest")}</h2>
      </AppScreenTop>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <AppFacts facts={facts} />
        <p className="px-4 pb-4 text-body leading-relaxed text-fg-muted">
          {t("testIntro")}
        </p>
      </div>
      <div className="shrink-0 px-4 pt-2 pb-safe-bar">
        <button
          type="button"
          onClick={session.start}
          className={`h-14 w-full text-lg active:scale-98 ${examCtaPillBase}`}
        >
          {t("testStart")}
        </button>
      </div>
    </>
  );
}
