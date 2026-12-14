import { useState } from "react";
import { useTranslations } from "next-intl";
import { LineIcon } from "@/components/Icon/LineIcon";
import { skippedAfter } from "@/utills/helpers/examQuestionStates";
import type { ExamSession } from "@/utills/helpers/hooks/exam";
import ExamNumbersSheet from "./ExamNumbersSheet";

type ExamBottomBarProps = { exam: ExamSession };

/**
 * Previous, "7 / 30" (opens every question's number), back to a skipped one, next. When the exam doesn't move on by itself
 * (a mistake, or auto-next is off), the next button grows and says so.
 */
export default function ExamBottomBar({ exam }: ExamBottomBarProps) {
  const t = useTranslations("Exam");
  const tA11y = useTranslations("A11y");
  const [numbersOpen, setNumbersOpen] = useState(false);
  const { nav, numberStates, waitsForUser } = exam;
  const position = `${nav.index + 1} / ${numberStates.length}`;
  const skipped = skippedAfter(numberStates, nav.index);

  return (
    <div className="flex shrink-0 items-center justify-center gap-2 border-t border-line px-3 pt-2 pb-safe-bar">
      <button
        type="button"
        onClick={nav.prev}
        aria-label={tA11y("prevQuestion")}
        className="flex h-12 w-14 shrink-0 items-center justify-center rounded-control text-fg-muted transition-colors hover:bg-surface-muted"
      >
        <LineIcon name="arrowLeft" />
      </button>

      <button
        type="button"
        onClick={() => setNumbersOpen(true)}
        aria-haspopup="dialog"
        aria-label={`${position}, ${tA11y("questionNumbers")}`}
        className="flex h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-control bg-surface-sunken text-sm font-semibold whitespace-nowrap tabular-nums transition-colors hover:bg-surface-strong sm:max-w-xs"
      >
        <LineIcon name="grid" className="h-4 w-4 text-fg-subtle" />
        {position}
      </button>

      {skipped.length > 0 && !waitsForUser && (
        <button
          type="button"
          onClick={() => nav.goTo(skipped[0])}
          className="h-12 shrink-0 rounded-control border border-dashed border-warning-strong bg-warning-soft px-2.5 text-xs font-semibold text-warning-strong tabular-nums"
        >
          {t("skippedQuestions", { count: skipped.length })}
        </button>
      )}

      <button
        type="button"
        onClick={waitsForUser ? exam.goOn : nav.next}
        aria-label={tA11y("nextQuestion")}
        className={`flex h-12 shrink-0 items-center justify-center gap-2 rounded-control bg-accent text-sm font-semibold text-on-accent transition-colors hover:bg-accent-strong ${waitsForUser ? "flex-1 sm:max-w-xs" : "w-14"}`}
      >
        {waitsForUser && t("reviewNext")}
        <LineIcon name="arrowRight" />
      </button>

      {numbersOpen && (
        <ExamNumbersSheet exam={exam} onClose={() => setNumbersOpen(false)} />
      )}
    </div>
  );
}
