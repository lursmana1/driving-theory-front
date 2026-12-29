import { LineIcon } from "@/components/Icon/LineIcon";

type QuizButtonProps = {
  selectAnswer: (value: string) => void;
  answerKey: string;
  answerText: string;
  selectedAnswer: string;
  /** Withheld during a live exam — the API only reveals it once the attempt ends. */
  correctAnswer?: string;
  /** Server verdict for the pick, used when `correctAnswer` is withheld. */
  selectedCorrect?: boolean | null;
  /** The app's one-ticket screen: smaller, so that all answers fit without scrolling. */
  compact?: boolean;
  /** An exam that says nothing until its end: another answer can still be picked. */
  changeable?: boolean;
};

type AnswerState = "idle" | "pending" | "correct" | "wrong" | "muted";

function resolveAnswerState(
  isThisSelected: boolean,
  hasSelected: boolean,
  answerKey: string,
  correctAnswer: string | undefined,
  selectedCorrect: boolean | null | undefined,
): AnswerState {
  if (!hasSelected) return "idle";

  if (correctAnswer) {
    if (answerKey === correctAnswer) return "correct";
    return isThisSelected ? "wrong" : "muted";
  }

  if (!isThisSelected) return "muted";
  if (selectedCorrect == null) return "pending";
  return selectedCorrect ? "correct" : "wrong";
}

function answerStateClass(state: AnswerState) {
  switch (state) {
    case "idle":
      return "cursor-pointer border-stage-line bg-stage-raised/50 text-stage-fg hover:border-accent hover:bg-stage-raised";
    case "pending":
      return "border-stage-fg/70 bg-stage-fg/10 text-stage-fg";
    case "correct":
      return "border-stage-success bg-success text-on-accent";
    case "wrong":
      return "border-stage-danger bg-danger text-on-accent";
    case "muted":
      return "border-stage-line text-stage-fg opacity-60";
  }
}

/** The answer's number: quiet until picked, then it takes the row's colour. */
function badgeStateClass(state: AnswerState) {
  switch (state) {
    case "idle":
      return "border-stage-line bg-stage-deep/60 text-stage-fg/70 group-hover:border-accent group-hover:text-stage-fg";
    case "pending":
      return "border-stage-fg/50 text-stage-fg";
    case "correct":
    case "wrong":
      return "border-on-accent/40 bg-on-accent/15 text-on-accent";
    case "muted":
      return "border-stage-line text-stage-fg/70";
  }
}

const QuizButton = ({
  selectAnswer,
  answerKey,
  answerText,
  selectedAnswer,
  correctAnswer,
  selectedCorrect,
  compact = false,
  changeable = false,
}: QuizButtonProps) => {
  const hasSelected = Boolean(selectedAnswer);
  const isThisSelected = selectedAnswer === answerKey;
  const canClick = changeable || !hasSelected;
  const state = resolveAnswerState(
    isThisSelected,
    // Nothing is settled while the answer can change: the others don't fade.
    changeable ? isThisSelected : hasSelected,
    answerKey,
    correctAnswer,
    selectedCorrect,
  );
  const size = compact
    ? "min-h-12 py-2 text-sm"
    : "min-h-14 py-3 sm:min-h-16 sm:py-4";

  return (
    <button
      type="button"
      onClick={() => {
        if (!canClick) return;
        selectAnswer(answerKey);
      }}
      disabled={!canClick}
      aria-pressed={changeable ? isThisSelected : undefined}
      className={`group flex w-full min-w-0 items-center gap-3 rounded-control border px-3 text-left font-georgian leading-snug transition sm:gap-3.5 sm:px-4 ${size} ${answerStateClass(state)}`}
    >
      {/* The whole row is the target; the small number matches keys 1–4 on desktop. */}
      <span
        aria-hidden
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold tabular-nums transition-colors ${badgeStateClass(state)}`}
      >
        {answerKey}
      </span>
      <span className="min-w-0 overflow-hidden wrap-break-word">{answerText}</span>
      {/* Not colour alone: a mark for colour-blind users (red and green look alike to ~8 % of men). */}
      {state === "correct" || state === "wrong" ? (
        <LineIcon
          name={state === "correct" ? "check" : "x"}
          strokeWidth={2.5}
          className="ml-auto h-5 w-5 shrink-0"
        />
      ) : null}
    </button>
  );
};

export default QuizButton;
