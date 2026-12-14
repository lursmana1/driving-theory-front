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
    <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden bg-surface text-fg">
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-line px-4 py-2">
        <div>
          <p className="font-georgian text-sm font-semibold">
            {t("reviewTitle")}
          </p>
          <p className="text-xs text-fg-subtle tabular-nums">
            {t("reviewProgress", { current: index + 1, count: items.length })}
          </p>
        </div>
        <button
          type="button"
          onClick={onDone}
          className="min-h-11 rounded-control border border-line px-3 text-sm font-medium transition-colors hover:bg-surface-muted"
        >
          {t("reviewDone")}
        </button>
      </div>

      {/* Keyed: every ticket opens at its top. */}
      <div
        key={String(item.question.id)}
        className="scrollbar-mouse-only min-h-0 flex-1 overflow-y-auto sm:p-6"
      >
        <div className="mx-auto max-w-4xl overflow-hidden bg-stage sm:rounded-card">
          <TicketQuiz
            question={item.question}
            questionIndex={index + 1}
            selectedAnswer={item.picked}
            priority
          />
        </div>
      </div>

      <div className="flex shrink-0 justify-center gap-2 border-t border-line px-3 pt-2 pb-safe-bar">
        <button
          type="button"
          onClick={goPrev}
          disabled={index === 0}
          className="h-12 flex-1 rounded-control border border-line text-sm font-semibold transition-colors hover:bg-surface-muted disabled:opacity-40 sm:max-w-xs"
        >
          {t("reviewPrev")}
        </button>
        <button
          type="button"
          onClick={goNext}
          className="h-12 flex-1 rounded-control bg-accent text-sm font-semibold text-on-accent transition-colors hover:bg-accent-strong sm:max-w-xs"
        >
          {isLast ? t("reviewDone") : t("reviewNext")}
        </button>
      </div>
    </div>
  );
}
