import { LineIcon } from "@/components/Icon/LineIcon";
import type { ExamSession } from "@/utills/helpers/hooks/exam";
import { answerState, type AnswerState } from "@/utills/helpers/answerState";

const ROW_CLASS = {
  idle: "text-fg hover:bg-surface-muted active:bg-surface-sunken",
  pending: "bg-accent-soft text-fg",
  correct: "bg-success-soft font-semibold text-success-strong",
  wrong: "bg-danger-soft font-semibold text-danger-strong",
  muted: "text-fg-subtle",
} satisfies Record<AnswerState, string>;

/** Not colour alone: a mark for colour-blind users. */
const ROW_ICON = { correct: "check", wrong: "x" } as const;

type ExamAnswerListProps = { exam: ExamSession };

/** The answers as one list with hairlines: it reads as one set and takes less height than cards. */
export default function ExamAnswerList({ exam }: ExamAnswerListProps) {
  return (
    <ul className="divide-y divide-line overflow-hidden rounded-card border border-line bg-surface">
      {exam.answers.map(({ key, text }) => (
        <AnswerRow
          key={key}
          answerKey={key}
          text={text}
          state={answerState({
            answerKey: key,
            picked: exam.selectedAnswer,
            correctAnswer: exam.q?.correct_answer,
            pickedIsCorrect: exam.selectedCorrect,
          })}
          onPick={exam.handleSelect}
        />
      ))}
    </ul>
  );
}

type AnswerRowProps = {
  answerKey: string;
  text: string | null;
  state: AnswerState;
  onPick: (key: string) => void;
};

function AnswerRow({ answerKey, text, state, onPick }: AnswerRowProps) {
  const icon =
    state === "correct" || state === "wrong" ? ROW_ICON[state] : null;

  return (
    <li>
      <button
        type="button"
        data-answer={answerKey}
        disabled={state !== "idle"}
        onClick={() => onPick(answerKey)}
        className={`flex min-h-13 w-full items-center gap-3 px-4 py-2.5 text-left font-georgian text-body leading-snug transition-colors sm:text-base sm:leading-snug lg:px-5 lg:py-4 ${ROW_CLASS[state]}`}
      >
        {/* Matches the keys 1–4 on a keyboard. */}
        <span
          aria-hidden
          className="w-3 shrink-0 text-sm font-bold tabular-nums text-fg-subtle"
        >
          {answerKey}
        </span>
        <span className="min-w-0 flex-1 wrap-break-word">{text}</span>
        {icon && <LineIcon name={icon} strokeWidth={3} />}
      </button>
    </li>
  );
}
