import { useTranslations } from "next-intl";
import { LineIcon } from "@/components/Icon/LineIcon";
import { BottomSheet } from "@/components/ui/BottomSheet";
import type { QuestionNumberState } from "@/utills/helpers/examQuestionStates";
import type { ExamSession } from "@/utills/helpers/hooks/exam";

const NUMBER_CLASS = {
  open: "border-line text-fg-muted hover:bg-surface-muted",
  skipped:
    "border-dashed border-warning-strong bg-warning-soft text-warning-strong",
  pending: "border-accent bg-accent-soft text-fg",
  correct: "border-transparent bg-success-soft text-success-strong",
  wrong: "border-transparent bg-danger-soft text-danger-strong",
} satisfies Record<QuestionNumberState, string>;

const TITLE_ID = "exam-numbers-title";

type ExamNumbersSheetProps = {
  exam: ExamSession;
  onClose: () => void;
};

/** The whole exam at a glance: the score, every question's number (a tap opens it), auto-next. */
export default function ExamNumbersSheet({
  exam,
  onClose,
}: ExamNumbersSheetProps) {
  const t = useTranslations("Exam");
  const tA11y = useTranslations("A11y");
  const { nav, numberStates } = exam;
  const skipped = numberStates.filter((state) => state === "skipped").length;

  const open = (index: number) => {
    nav.goTo(index);
    onClose();
  };

  return (
    <BottomSheet labelledBy={TITLE_ID} onClose={onClose}>
      <div className="flex items-center justify-between">
        <h2 id={TITLE_ID} className="text-lg font-bold text-fg">
          {t("questions")}
        </h2>
        <button
          type="button"
          data-autofocus
          onClick={onClose}
          aria-label={tA11y("close")}
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-control text-fg-muted hover:bg-surface-muted"
        >
          <LineIcon name="x" />
        </button>
      </div>

      <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium tabular-nums">
        <span className="text-success-strong">
          {t("correctCount")}: {exam.score}
        </span>
        <span className="text-danger">
          {t("wrongCount")}: {exam.mistake} / {exam.examRules.maxMistakes}
        </span>
        {skipped > 0 && (
          <span className="text-warning-strong">
            {t("skippedQuestions", { count: skipped })}
          </span>
        )}
      </p>

      <div className="grid grid-cols-6 gap-2">
        {numberStates.map((state, index) => (
          <QuestionNumber
            key={index}
            number={index + 1}
            state={state}
            isCurrent={index === nav.index}
            onClick={() => open(index)}
          />
        ))}
      </div>

      <label className="flex min-h-11 items-center justify-between gap-4 border-t border-line pt-4">
        <span className="space-y-0.5">
          <span className="block text-sm font-semibold text-fg">
            {t("autoAdvance")}
          </span>
          <span className="block text-xs text-fg-subtle">
            {t("autoAdvanceHint")}
          </span>
        </span>
        <input
          type="checkbox"
          checked={exam.autoAdvance}
          onChange={(e) => exam.handleAutoAdvanceChange(e.target.checked)}
          className="h-6 w-6 shrink-0 accent-accent"
        />
      </label>
    </BottomSheet>
  );
}

type QuestionNumberProps = {
  number: number;
  state: QuestionNumberState;
  isCurrent: boolean;
  onClick: () => void;
};

function QuestionNumber({
  number,
  state,
  isCurrent,
  onClick,
}: QuestionNumberProps) {
  const t = useTranslations("A11y");
  const ring = isCurrent
    ? "ring-2 ring-accent ring-offset-2 ring-offset-surface"
    : "";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={t("questionState", { number, state })}
      aria-current={isCurrent ? "step" : undefined}
      className={`h-11 rounded-control border text-sm font-semibold tabular-nums transition-colors ${NUMBER_CLASS[state]} ${ring}`}
    >
      {number}
    </button>
  );
}
