"use client";

import { useLocale, useTranslations } from "next-intl";
import { AppCard } from "@/components/AppParts/AppCard";
import { QuestionAudioButton } from "@/components/QuestionAudio/QuestionAudioButton";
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
export function AppPlanCard({ card, ...steps }: AppPlanCardProps) {
  const t = useTranslations("StudyPlan");
  const locale = useLocale();
  const { text, audio } = lessonCardContent(card, locale);
  const { id, image, title, signNumber } = card;

  return (
    <AppCard
      card={{ id, image, number: signNumber, title, text }}
      nextLabel={t("cardToTickets")}
      {...steps}
    >
      {audio && (
        <QuestionAudioButton
          id={`card-audio-${id}`}
          src={audio}
          tone="surface"
          label={t("cardListen")}
        />
      )}
    </AppCard>
  );
}
