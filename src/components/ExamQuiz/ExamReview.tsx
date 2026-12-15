"use client";

import { useCallback, useState } from "react";
import { useTranslations } from "next-intl";
import TicketQuiz from "@/components/TicketsQuiz/TicketsQuiz";
import useArrowNavigation from "@/utills/helpers/hooks/useArrowNavigation";
import type { ExamReviewItem } from "@/utills/helpers/examReview";

type ExamReviewProps = {
  items: ExamReviewItem[];
  onDone: () => void;
};

export default function ExamReview({ items, onDone }: ExamReviewProps) {
  const t = useTranslations("Exam");
  const [index, setIndex] = useState(0);
  const item = items[index];
  const isLast = index >= items.length - 1;

  const goPrev = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1));
  }, []);

  const goNext = useCallback(() => {
    if (index >= items.length - 1) {
      onDone();
      return;
    }
    setIndex((i) => i + 1);
  }, [index, items.length, onDone]);

  useArrowNavigation(goPrev, goNext);

  if (!item) return null;

  return (
    <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden bg-stage">
      <div className="flex shrink-0 items-center justify-between gap-3 px-3 py-3 sm:px-4">
        <div>
          <p className="font-georgian text-sm font-semibold text-stage-fg">
            {t("reviewTitle")}
          </p>
          <p className="text-xs text-stage-fg/70">
            {t("reviewProgress", { current: index + 1, count: items.length })}
          </p>
        </div>
        <button
          type="button"
          onClick={onDone}
          className="rounded-control-sm border border-stage-fg/25 px-3 py-1.5 text-sm font-medium text-stage-fg hover:bg-stage-fg/10"
        >
          {t("reviewDone")}
        </button>
      </div>

      {/* Keyed: every ticket opens at its top. */}
      <div
        key={String(item.question.id)}
        className="scrollbar-mouse-only min-h-0 flex-1 overflow-y-auto"
      >
        <TicketQuiz
          question={item.question}
          questionIndex={index + 1}
          selectedAnswer={item.picked}
          priority
        />
      </div>

      <div className="flex shrink-0 gap-2 border-t border-stage-fg/10 px-3 py-3 sm:px-4">
        <button
          type="button"
          onClick={goPrev}
          disabled={index === 0}
          className="flex-1 rounded-control border border-stage-fg/25 py-3 text-sm font-semibold text-stage-fg disabled:opacity-40"
        >
          {t("reviewPrev")}
        </button>
        <button
          type="button"
          onClick={goNext}
          className="flex-1 rounded-control bg-accent py-3 text-sm font-semibold text-on-accent hover:bg-accent-strong"
        >
          {isLast ? t("reviewDone") : t("reviewNext")}
        </button>
      </div>
    </div>
  );
}
