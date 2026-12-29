"use client";

import { useEffect, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AppStepBar } from "@/components/AppParts/AppStepBar";
import ExamQuestionPane from "@/components/ExamQuiz/ExamQuestionPane";
import { QuestionAudioButton } from "@/components/QuestionAudio/QuestionAudioButton";
import SignLinkedText from "@/components/Signs/SignLinkedText";
import type { LessonCard } from "@/lib/types/studyPlan";
import { lessonCardContent } from "@/utills/helpers/lessonCardText";

type AppPlanCardProps = {
  card: LessonCard;
  /** Which side the card slides in from. */
  direction: "next" | "prev";
  onPrev?: () => void;
  onNext: () => void;
};

/** What a lesson teaches: one sign, marking or rule across the screen. Key it by the card. */
export function AppPlanCard({
  card,
  direction,
  onPrev,
  onNext,
}: AppPlanCardProps) {
  const t = useTranslations("StudyPlan");
  const locale = useLocale();
  const { text, audio } = lessonCardContent(card, locale);
  const titleRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => titleRef.current?.focus({ preventScroll: true }), []);

  return (
    <>
      <ExamQuestionPane
        questionId={card.id}
        direction={direction}
        onPrev={onPrev}
        onNext={onNext}
      >
        {card.image && (
          <div className="flex justify-center bg-surface-muted py-6">
            {/* eslint-disable-next-line @next/next/no-img-element -- static sign SVG */}
            <img
              src={card.image}
              alt=""
              width={192}
              height={192}
              // Lower on a small phone, so that the text starts on the first screen.
              className="h-[min(12rem,30dvh)] w-48 object-contain"
            />
          </div>
        )}
        <div className="px-4 pt-4 pb-6">
          {card.signNumber && (
            <p className="text-sm font-semibold text-accent tabular-nums">
              {card.signNumber}
            </p>
          )}
          <h2
            ref={titleRef}
            tabIndex={-1}
            className="text-xl leading-snug font-bold outline-none"
          >
            {card.title}
          </h2>
          {text && (
            <p className="mt-2 text-body leading-relaxed text-fg-muted">
              <SignLinkedText text={text} />
            </p>
          )}
        </div>
      </ExamQuestionPane>
      <AppStepBar
        onPrev={onPrev}
        onNext={onNext}
        nextLabel={t("cardToTickets")}
      >
        {audio && (
          <QuestionAudioButton
            id={`card-audio-${card.id}`}
            src={audio}
            tone="surface"
            label={t("cardListen")}
          />
        )}
      </AppStepBar>
    </>
  );
}
