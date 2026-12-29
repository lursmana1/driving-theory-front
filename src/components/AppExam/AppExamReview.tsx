"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AppDialogScreen } from "@/components/AppParts/AppDialogScreen";
import { AppTicket } from "@/components/AppTickets/AppTicket";
import type { ExamReviewItem } from "@/utills/helpers/examReview";

type AppExamReviewProps = {
  mistakes: ExamReviewItem[];
  /** Place of the one to start with. */
  first: number;
  onClose: () => void;
};

/** The exam's mistakes as tickets with their explanation, over the result. */
export function AppExamReview({
  mistakes,
  first,
  onClose,
}: AppExamReviewProps) {
  const t = useTranslations("Exam");
  const [place, setPlace] = useState<{
    index: number;
    direction: "next" | "prev";
  }>({ index: first, direction: "next" });

  const { question, picked } = mistakes[place.index];
  const previous = () =>
    setPlace(({ index }) => ({ index: index - 1, direction: "prev" }));
  const next = () =>
    setPlace(({ index }) => ({ index: index + 1, direction: "next" }));

  return (
    <AppDialogScreen
      title={t("reviewTitle")}
      place={{ number: place.index + 1, total: mistakes.length }}
      onClose={onClose}
    >
      <AppTicket
        key={question.id}
        question={question}
        picked={picked}
        direction={place.direction}
        onPrev={place.index > 0 ? previous : undefined}
        onNext={place.index < mistakes.length - 1 ? next : undefined}
      />
    </AppDialogScreen>
  );
}
