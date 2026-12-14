import { useTranslations } from "next-intl";
import { LineIcon } from "@/components/Icon/LineIcon";
import {
  skippedAfter,
  type QuestionNumberState,
} from "@/utills/helpers/examQuestionStates";

type ExamSkippedButtonProps = {
  states: QuestionNumberState[];
  /** Index of the open question. */
  current: number;
  onSelect: (index: number) => void;
};

/** How many other questions were skipped; a tap opens the next one. Nothing when there are none. */
export default function ExamSkippedButton({
  states,
  current,
  onSelect,
}: ExamSkippedButtonProps) {
  const t = useTranslations("Exam");
  const skipped = skippedAfter(states, current);
  if (skipped.length === 0) return null;

  return (
    <button
      type="button"
      onClick={() => onSelect(skipped[0])}
      className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-control border border-dashed border-stage-highlight px-3 text-sm font-medium text-stage-highlight transition-colors hover:bg-stage-highlight/15"
    >
      {t("skippedQuestions", { count: skipped.length })}
      <LineIcon name="arrowRight" className="h-4 w-4" />
    </button>
  );
}
