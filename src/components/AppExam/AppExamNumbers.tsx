import { useTranslations } from "next-intl";
import type { QuestionNumberState } from "@/utills/helpers/examQuestionStates";

const NUMBER_CLASS = {
  open: "bg-surface-strong text-fg-muted",
  skipped: "bg-warning-muted text-warning-strong",
  pending: "bg-accent-soft text-fg",
  correct: "bg-success text-on-accent",
  wrong: "bg-danger text-on-accent",
} satisfies Record<QuestionNumberState, string>;

type AppExamNumbersProps = {
  states: QuestionNumberState[];
  /** Index of the open question, if one is on the screen. */
  current?: number;
  /** Which numbers open something. */
  canOpen: (state: QuestionNumberState) => boolean;
  onOpen: (index: number) => void;
};

/** Every question's number in the colour of its answer. */
export function AppExamNumbers({
  states,
  current,
  canOpen,
  onOpen,
}: AppExamNumbersProps) {
  return (
    <ol className="grid grid-cols-6 gap-2">
      {states.map((state, index) => (
        <li key={index}>
          <QuestionNumber
            number={index + 1}
            state={state}
            isCurrent={index === current}
            onOpen={canOpen(state) ? () => onOpen(index) : undefined}
          />
        </li>
      ))}
    </ol>
  );
}

type QuestionNumberProps = {
  number: number;
  state: QuestionNumberState;
  isCurrent: boolean;
  /** Left out: the number is only to look at. */
  onOpen?: () => void;
};

function QuestionNumber({
  number,
  state,
  isCurrent,
  onOpen,
}: QuestionNumberProps) {
  const t = useTranslations("A11y");
  const ring = isCurrent
    ? "ring-2 ring-fg ring-offset-2 ring-offset-surface"
    : "";

  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={!onOpen}
      aria-label={t("questionState", { number, state })}
      aria-current={isCurrent ? "step" : undefined}
      className={`flex h-11 w-full items-center justify-center rounded-control text-sm font-semibold tabular-nums enabled:active:scale-95 ${NUMBER_CLASS[state]} ${ring}`}
    >
      {number}
    </button>
  );
}
