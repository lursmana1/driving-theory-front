import { useTranslations } from "next-intl";
import { LineIcon } from "@/components/Icon/LineIcon";
import type { QuestionNumberState } from "@/utills/helpers/examQuestionStates";
import { useCenterCurrentItem } from "@/utills/helpers/hooks/useCenterCurrentItem";

type ExamQuestionNavProps = {
  states: QuestionNumberState[];
  /** Index of the open question. */
  current: number;
  onPrev: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
};

const NUMBER_STATE_CLASS = {
  open: "border-stage-line text-stage-fg/80",
  skipped:
    "border-dashed border-stage-highlight bg-stage-highlight/15 text-stage-highlight",
  pending: "border-stage-fg/50 bg-stage-fg/15 text-stage-fg",
  correct: "border-stage-success bg-success text-on-accent",
  wrong: "border-stage-danger bg-danger text-on-accent",
} satisfies Record<QuestionNumberState, string>;

const arrowBase =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-control border transition-colors";

/**
 * The exam's bottom bar, always on screen: previous / next, and between them every question's
 * number with its state. A tap on a number opens that question (e.g. a skipped one).
 */
export default function ExamQuestionNav({
  states,
  current,
  onPrev,
  onNext,
  onSelect,
}: ExamQuestionNavProps) {
  const t = useTranslations("A11y");
  const stripRef = useCenterCurrentItem(current);

  return (
    <div className="flex shrink-0 items-center gap-2 border-t border-stage-line px-3 pt-2 pb-safe-bar sm:px-4">
      <button
        type="button"
        onClick={onPrev}
        aria-label={t("prevQuestion")}
        className={`${arrowBase} border-stage-line bg-stage-raised text-stage-fg hover:bg-stage-hover`}
      >
        <LineIcon name="arrowLeft" />
      </button>

      <nav
        ref={stripRef}
        aria-label={t("questionNumbers")}
        className="relative min-w-0 flex-1 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="mx-auto flex w-max">
          {states.map((state, index) => (
            <QuestionNumber
              key={index}
              number={index + 1}
              state={state}
              isCurrent={index === current}
              onClick={() => onSelect(index)}
            />
          ))}
        </div>
      </nav>

      <button
        type="button"
        onClick={onNext}
        aria-label={t("nextQuestion")}
        className={`${arrowBase} border-transparent bg-accent text-on-accent hover:bg-accent-strong`}
      >
        <LineIcon name="arrowRight" />
      </button>
    </div>
  );
}

type QuestionNumberProps = {
  number: number;
  state: QuestionNumberState;
  isCurrent: boolean;
  onClick: () => void;
};

/** A 32 px circle inside a 44 px tap target. */
function QuestionNumber({
  number,
  state,
  isCurrent,
  onClick,
}: QuestionNumberProps) {
  const t = useTranslations("A11y");
  const ring = isCurrent
    ? "ring-2 ring-stage-fg ring-offset-2 ring-offset-stage"
    : "";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={t("questionState", { number, state })}
      aria-current={isCurrent ? "step" : undefined}
      className="flex h-11 w-11 shrink-0 items-center justify-center"
    >
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold tabular-nums ${NUMBER_STATE_CLASS[state]} ${ring}`}
      >
        {number}
      </span>
    </button>
  );
}
