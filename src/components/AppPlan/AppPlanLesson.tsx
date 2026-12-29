"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AppCloseButton, AppScreenTop } from "@/components/AppParts/AppScreen";
import { AppStepBar } from "@/components/AppParts/AppStepBar";
import { AppExamMarks } from "@/components/AppExam/AppExamMarks";
import { AppTicket } from "@/components/AppTickets/AppTicket";
import ExamImagePreloader from "@/components/ExamQuiz/ExamImagePreloader";
import { PlanResumeNotice } from "@/components/StudyPlan/PlanPrimitives";
import {
  usePlanStepProgress,
  type PlanStepTracking,
} from "@/utills/helpers/hooks/usePlanStepProgress";
import {
  lessonMarks,
  type PlanLessonItem,
} from "@/utills/helpers/planLessonItems";
import { AppPlanCard } from "./AppPlanCard";

type AppPlanLessonProps = {
  items: PlanLessonItem[];
  /** Keeps the place on this phone; left out for a round that always starts over. */
  resumeKey?: string;
  tracking?: PlanStepTracking;
  onAnswered: (questionId: number, correct: boolean) => void;
  onFinish: () => void;
  onClose: () => void;
};

/** A lesson one screen at a time: a card, its tickets, the next card. A round of tickets is a lesson without cards. */
export function AppPlanLesson({
  items,
  resumeKey,
  tracking,
  onAnswered,
  onFinish,
  onClose,
}: AppPlanLessonProps) {
  const t = useTranslations("StudyPlan");
  const tClose = useTranslations("AppTickets")("close");
  const progress = usePlanStepProgress(resumeKey, items.length, tracking);
  const { position, setPosition, answers, setAnswers } = progress;
  const [direction, setDirection] = useState<"next" | "prev">("next");

  const item = items[position];
  if (!item) return null;

  const marks = lessonMarks(items, position, answers);
  const questions = items.flatMap((each) =>
    each.kind === "question" ? each.question : [],
  );
  const asked = items
    .slice(0, position + 1)
    .filter(({ kind }) => kind === "question").length;

  const goTo = (next: number) => {
    setDirection(next > position ? "next" : "prev");
    setPosition(next);
  };
  const previous = position > 0 ? () => goTo(position - 1) : undefined;
  const next = () => {
    if (position < items.length - 1) {
      goTo(position + 1);
      return;
    }
    progress.finished();
    onFinish();
  };

  const renderItem = () => {
    if (item.kind === "card") {
      return (
        <AppPlanCard
          key={item.card.id}
          card={item.card}
          direction={direction}
          onPrev={previous}
          onNext={next}
        />
      );
    }
    if (item.kind === "withoutCard") {
      return (
        <>
          <p className="flex flex-1 items-center justify-center px-6 text-center text-xl font-bold">
            {t("withoutCardTitle")}
          </p>
          <AppStepBar
            onPrev={previous}
            onNext={next}
            nextLabel={t("cardToTickets")}
          />
        </>
      );
    }
    const id = String(item.question.id);
    const picked = answers[id] ?? null;
    return (
      <AppTicket
        key={id}
        question={item.question}
        picked={picked}
        onPick={(key) => {
          setAnswers((current) => ({ ...current, [id]: key }));
          onAnswered(Number(id), key === item.question.correct_answer);
        }}
        direction={direction}
        onPrev={previous}
        onNext={picked ? next : undefined}
      />
    );
  };

  return (
    <>
      <AppScreenTop>
        <AppCloseButton label={tClose} onClick={onClose} />
        <AppExamMarks {...marks} />
        <p className="shrink-0 font-bold tabular-nums">
          {`${marks.current + 1} / ${marks.states.length}`}
        </p>
      </AppScreenTop>
      {progress.resumedAt != null && (
        <div className="shrink-0 px-4 pb-2">
          <PlanResumeNotice onRestart={progress.restart} />
        </div>
      )}
      {renderItem()}
      <ExamImagePreloader questions={questions} currentIndex={asked - 1} />
    </>
  );
}
