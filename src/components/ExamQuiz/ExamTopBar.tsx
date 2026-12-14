import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { LineIcon } from "@/components/Icon/LineIcon";
import type { QuestionNumberState } from "@/utills/helpers/examQuestionStates";
import ExamProgressLine from "./ExamProgressLine";

type ExamTopBarProps = {
  states: QuestionNumberState[];
  /** Index of the open question. */
  current: number;
  /** Opens a question picked on the line. */
  onSelect: (index: number) => void;
  timer: ReactNode;
  onLeave: () => void;
};

/** Leave, the whole exam as one line, and the time left. */
export default function ExamTopBar({
  states,
  current,
  onSelect,
  timer,
  onLeave,
}: ExamTopBarProps) {
  const t = useTranslations("Exam");

  return (
    <div className="flex h-12 shrink-0 items-center gap-2 px-1 sm:px-4">
      <button
        type="button"
        onClick={onLeave}
        aria-label={t("leaveGo")}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control text-fg-muted transition-colors hover:bg-surface-muted"
      >
        <LineIcon name="x" />
      </button>
      <ExamProgressLine states={states} current={current} onSelect={onSelect} />
      <span className="w-14 shrink-0 pr-2 text-right text-sm font-semibold tabular-nums">
        {timer}
      </span>
    </div>
  );
}
