"use client";

import { useEffect, useRef, useState, type SyntheticEvent } from "react";
import { useTranslations } from "next-intl";
import { AppCloseButton, AppScreenTop } from "@/components/AppParts/AppScreen";
import { AppTicket } from "@/components/AppTickets/AppTicket";
import type { ExamReviewItem } from "@/utills/helpers/examReview";

type AppExamReviewProps = {
  mistakes: ExamReviewItem[];
  /** Place of the one to start with. */
  first: number;
  onClose: () => void;
};

/**
 * The exam's mistakes as tickets with their explanation. A native modal `<dialog>` over the result, so that Android's
 * back button closes it and not the exam. Mount it to open it.
 */
export function AppExamReview({
  mistakes,
  first,
  onClose,
}: AppExamReviewProps) {
  const t = useTranslations("Exam");
  const tTickets = useTranslations("AppTickets");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [place, setPlace] = useState<{
    index: number;
    direction: "next" | "prev";
  }>({ index: first, direction: "next" });

  useEffect(() => dialogRef.current?.showModal(), []);

  const { question, picked } = mistakes[place.index];
  const previous = () =>
    setPlace(({ index }) => ({ index: index - 1, direction: "prev" }));
  const next = () =>
    setPlace(({ index }) => ({ index: index + 1, direction: "next" }));

  // React also passes on the close of the explanation, a dialog inside this one.
  const closeSelf = (e: SyntheticEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={t("reviewTitle")}
      onClose={closeSelf}
      className="stage-as-page fixed inset-0 mx-auto h-dvh max-h-none w-full max-w-2xl animate-app-page flex-col overflow-hidden bg-canvas font-georgian text-fg open:flex"
    >
      <AppScreenTop>
        <AppCloseButton label={tTickets("close")} onClick={onClose} />
        <h2 className="min-w-0 flex-1 truncate text-lg font-bold">
          {t("reviewTitle")}
        </h2>
        <p className="shrink-0 font-semibold tabular-nums">
          {tTickets("counter", {
            number: place.index + 1,
            total: mistakes.length,
          })}
        </p>
      </AppScreenTop>
      <AppTicket
        key={question.id}
        question={question}
        picked={picked}
        direction={place.direction}
        onPrev={place.index > 0 ? previous : undefined}
        onNext={place.index < mistakes.length - 1 ? next : undefined}
      />
    </dialog>
  );
}
