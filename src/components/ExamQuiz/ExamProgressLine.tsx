import { useState, type PointerEvent } from "react";
import type { QuestionNumberState } from "@/utills/helpers/examQuestionStates";
import { segmentIndexAt } from "@/utills/helpers/segmentIndexAt";

const SEGMENT_CLASS = {
  open: "bg-line",
  skipped: "bg-warning",
  pending: "bg-accent",
  correct: "bg-success",
  wrong: "bg-danger",
} satisfies Record<QuestionNumberState, string>;

type ExamProgressLineProps = {
  states: QuestionNumberState[];
  /** Index of the open question. */
  current: number;
  onSelect: (index: number) => void;
};

/** The question under the pointer, before it is chosen. */
type Target = { index: number; byMouse: boolean };

/**
 * The whole exam as one line, a segment per question. A click opens that question. On a phone a
 * segment is only ~8 px wide, so the finger slides along the line, a big number in the middle of the
 * screen says where it is, and letting go opens it.
 *
 * Hidden from screen readers and the keyboard: the numbers sheet does the same with real buttons.
 */
export default function ExamProgressLine({
  states,
  current,
  onSelect,
}: ExamProgressLineProps) {
  const [target, setTarget] = useState<Target | null>(null);

  const indexUnder = (e: PointerEvent<HTMLDivElement>) => {
    const line = e.currentTarget.getBoundingClientRect();
    return segmentIndexAt(e.clientX - line.left, line.width, states.length);
  };
  const aim = (e: PointerEvent<HTMLDivElement>) =>
    setTarget({ index: indexUnder(e), byMouse: e.pointerType === "mouse" });
  const clear = () => setTarget(null);

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    clear();
    if (target && e.button === 0) onSelect(indexUnder(e));
  };

  const segmentClass = (index: number) => {
    if (index === current) return "h-3 bg-fg";
    return `${SEGMENT_CLASS[states[index]]} ${index === target?.index ? "h-3" : "h-1.5"}`;
  };

  return (
    <div
      aria-hidden
      onPointerDown={aim}
      onPointerMove={aim}
      onPointerUp={onPointerUp}
      onPointerLeave={clear}
      onPointerCancel={clear}
      className="relative flex h-11 min-w-0 flex-1 cursor-pointer touch-none items-center select-none"
    >
      {states.map((_, index) => (
        <span key={index} className="flex-1 px-px">
          <span className={`block rounded-full ${segmentClass(index)}`} />
        </span>
      ))}

      {target?.byMouse && (
        <span
          className="pointer-events-none absolute top-full z-20 -mt-1 -translate-x-1/2 rounded-xs bg-inverse px-2 py-0.5 text-xs font-semibold text-fg-inverse tabular-nums"
          style={{ left: `${((target.index + 0.5) / states.length) * 100}%` }}
        >
          {target.index + 1}
        </span>
      )}
      {target && !target.byMouse && (
        <span className="pointer-events-none fixed top-1/3 left-1/2 z-40 flex h-24 w-24 -translate-x-1/2 items-center justify-center rounded-card bg-inverse text-4xl font-bold text-fg-inverse tabular-nums shadow-overlay">
          {target.index + 1}
        </span>
      )}
    </div>
  );
}
