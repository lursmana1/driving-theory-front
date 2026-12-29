"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AppExamMarks } from "@/components/AppExam/AppExamMarks";
import { AppExamNumbers } from "@/components/AppExam/AppExamNumbers";
import { AppPhoto } from "@/components/AppParts/AppPhoto";
import { AppQuestion } from "@/components/AppParts/AppQuestion";
import { AppCloseButton, AppScreenTop } from "@/components/AppParts/AppScreen";
import { AppStepBar } from "@/components/AppParts/AppStepBar";
import ExamImagePreloader from "@/components/ExamQuiz/ExamImagePreloader";
import BottomSheet from "@/components/ui/BottomSheet";
import { PLAN_TEST_LOW_TIME_SECONDS } from "@/CONSTS/studyPlan";
import { outlinePillBase } from "@/layoutComponents/Header/headerStyles";
import { nextOpenIndex } from "@/utills/helpers/examQuestionStates";
import { formatExamDuration } from "@/utills/helpers/formatExamDuration";
import type { PlanDayTestSession } from "@/utills/helpers/hooks/usePlanDayTest";

type AppPlanTestRunProps = {
  session: PlanDayTestSession;
  onClose: () => void;
};

const every = () => true;

/** The day exam while the clock runs. Nothing tells right from wrong before the end. */
export function AppPlanTestRun({ session, onClose }: AppPlanTestRunProps) {
  const t = useTranslations("StudyPlan");
  const tA11y = useTranslations("A11y");
  const tClose = useTranslations("AppTickets")("close");
  const [numbersOpen, setNumbersOpen] = useState(false);
  /** Which side the question slides in from. An answer goes on by itself, so forward unless told otherwise. */
  const [direction, setDirection] = useState<"next" | "prev">("next");

  const { questions, question, index, answers, total, secondsLeft } = session;
  if (!question) return null;

  const isLowTime = secondsLeft <= PLAN_TEST_LOW_TIME_SECONDS;
  const states = questions.map(({ id }) =>
    answers[String(id)] ? ("pending" as const) : ("open" as const),
  );
  const nextOpen = nextOpenIndex(questions, answers, index);
  const position = `${index + 1} / ${total}`;
  const closeNumbers = () => setNumbersOpen(false);

  const goTo = (to: number) => {
    setDirection(to < index ? "prev" : "next");
    session.goTo(to);
  };
  const pick = (key: string) => {
    setDirection("next");
    session.pick(key);
  };
  const previous = index > 0 ? () => goTo(index - 1) : undefined;
  const following = index < total - 1 ? () => goTo(index + 1) : undefined;
  // On to the next open question. Every one answered: the exam ends by itself, unless the learner went back to check.
  const onward = () => {
    if (session.allAnswered) return session.finish;
    return nextOpen == null ? undefined : () => goTo(nextOpen);
  };

  return (
    <>
      <ExamImagePreloader questions={questions} currentIndex={index} />
      <AppScreenTop>
        <AppCloseButton label={t("testLeaveGo")} onClick={onClose} />
        <AppExamMarks states={states} current={index} />
        <span
          role="timer"
          aria-label={t("testTimeLeft")}
          className={`shrink-0 font-bold tabular-nums ${isLowTime ? "text-danger" : ""}`}
        >
          {formatExamDuration(secondsLeft)}
        </span>
        {/* Said once, when the last minute starts. */}
        <span className="sr-only" aria-live="assertive">
          {isLowTime ? t("testLowTime") : ""}
        </span>
      </AppScreenTop>
      <AppQuestion
        key={question.id}
        question={question}
        photo={
          !!question.hasImg &&
          question.img && (
            <AppPhoto src={question.img} alt={question.question} />
          )
        }
        picked={answers[String(question.id)] ?? null}
        undecided
        onPick={pick}
        status=""
        direction={direction}
        onPrev={previous}
        onNext={following}
      />
      <AppStepBar
        onPrev={previous}
        onNext={onward()}
        nextLabel={session.allAnswered ? t("testFinish") : undefined}
      >
        <button
          type="button"
          onClick={() => setNumbersOpen(true)}
          aria-haspopup="dialog"
          aria-label={`${position}, ${tA11y("questionNumbers")}`}
          className={`h-12 min-w-20 shrink-0 px-3 tabular-nums ${outlinePillBase}`}
        >
          {position}
        </button>
      </AppStepBar>

      <BottomSheet
        open={numbersOpen}
        onClose={closeNumbers}
        label={t("testNavigator")}
        closeLabel={tClose}
        dimmed
      >
        <h2 className="shrink-0 px-4 pb-3 text-lg font-bold">
          {t("testNavigator")}
        </h2>
        {/* The padding leaves room for the ring of the open question. */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-1 pb-safe-sheet">
          <AppExamNumbers
            states={states}
            current={index}
            canOpen={every}
            onOpen={(to) => {
              goTo(to);
              closeNumbers();
            }}
          />
        </div>
      </BottomSheet>
    </>
  );
}
