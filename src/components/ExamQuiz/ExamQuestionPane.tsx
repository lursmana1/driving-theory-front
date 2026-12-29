import type { ReactNode } from "react";
import { LineIcon } from "@/components/Icon/LineIcon";
import { useSwipeable } from "@/utills/helpers/hooks/useSwipeable";

type ExamQuestionPaneProps = {
  questionId: string | number;
  /** Which side the question slides in from. */
  direction: "next" | "prev";
  /** Swipe targets; left out on the first / last question. */
  onPrev?: () => void;
  onNext?: () => void;
  children: ReactNode;
  /** The row under the last answer, if there is one. */
  footer?: ReactNode;
};

/**
 * The only part of the exam that scrolls: the photo, the question and its answers. Keyed by the
 * question, so each one opens at its top whatever the previous one was scrolled to.
 */
export default function ExamQuestionPane({
  questionId,
  direction,
  onPrev,
  onNext,
  children,
  footer,
}: ExamQuestionPaneProps) {
  const { layerRef, handlers } = useSwipeable({
    onSwipeLeft: onNext,
    onSwipeRight: onPrev,
  });
  // With a footer the hint's own place is behind it, so it disappears once the last answer is in view.
  const hintEnd = footer ? "" : "hidden-at-scroll-end";
  const slideIn =
    direction === "next" ? "animate-slide-in-next" : "animate-slide-in-prev";

  return (
    <div
      key={questionId}
      className="scrollbar-mouse-only relative min-h-0 flex-1 touch-pan-y touch-pinch-zoom select-none overflow-y-auto overflow-x-hidden overscroll-y-contain"
      {...handlers}
    >
      <div
        ref={layerRef}
        className="min-h-full transition-transform duration-200 ease-out motion-reduce:transition-none"
      >
        <div className={`flex w-full flex-col ${slideIn}`}>
          {children}
          {footer && <div className="relative z-10 bg-stage">{footer}</div>}
          {/* "More below": sticks to the bottom edge over a cut-off answer. */}
          <div
            aria-hidden
            className={`pointer-events-none sticky bottom-0 -mt-12 flex h-12 shrink-0 items-end justify-center bg-linear-to-t from-stage to-transparent pb-1 ${hintEnd}`}
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-stage-line bg-stage-raised text-stage-fg">
              <LineIcon name="arrowDown" className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
