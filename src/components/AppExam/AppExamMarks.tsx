import type { QuestionNumberState } from "@/utills/helpers/examQuestionStates";

const MARK_CLASS = {
  open: "bg-surface-strong",
  skipped: "bg-warning",
  pending: "bg-accent",
  correct: "bg-success",
  wrong: "bg-danger",
} satisfies Record<QuestionNumberState, string>;

type AppExamMarksProps = {
  states: QuestionNumberState[];
  /** Index of the open question. */
  current: number;
};

/** The whole exam as one line, a mark per question. Only to look at: the numbers sheet opens and reads out the same. */
export function AppExamMarks({ states, current }: AppExamMarksProps) {
  return (
    <div aria-hidden className="flex h-2.5 min-w-0 flex-1 gap-0.5">
      {states.map((state, index) => (
        <span
          key={index}
          className={`flex-1 rounded-full ${index === current ? "bg-fg" : MARK_CLASS[state]}`}
        />
      ))}
    </div>
  );
}
