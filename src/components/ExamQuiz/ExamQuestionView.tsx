import { useTranslations } from "next-intl";
import { LineIcon } from "@/components/Icon/LineIcon";
import type { ExamSession } from "@/utills/helpers/hooks/exam";
import { useIsBelowView } from "@/utills/helpers/hooks/useIsBelowView";
import { useSwipeable } from "@/utills/helpers/hooks/useSwipeable";
import ExamAnswerList from "./ExamAnswerList";
import ExamPhoto from "./ExamPhoto";

type ExamQuestionViewProps = { exam: ExamSession };

/**
 * One question, the only part of the exam that scrolls. The photo goes edge to edge on a phone and
 * stays on top while long answers scroll under it, so the picture and the text about it are always
 * seen together; on a screen wider than tall they sit side by side.
 *
 * Render it with the question's id as `key`: each one then opens at its top.
 */
export default function ExamQuestionView({ exam }: ExamQuestionViewProps) {
  const t = useTranslations("A11y");
  const { q, nav, numberStates } = exam;
  const { ref: endRef, isBelow: hasMoreBelow } =
    useIsBelowView<HTMLDivElement>();
  const { layerRef, handlers } = useSwipeable({
    onSwipeLeft: nav.index < numberStates.length - 1 ? nav.next : undefined,
    onSwipeRight: nav.index > 0 ? nav.prev : undefined,
  });
  if (!q) return null;

  const photo = q.hasImg ? q.img : null;
  const state = numberStates[nav.index];
  const isGraded = state === "correct" || state === "wrong";
  const slideIn =
    nav.direction === "next"
      ? "animate-slide-in-next"
      : "animate-slide-in-prev";
  const layout = photo
    ? "max-w-6xl landscape:grid landscape:grid-cols-[1.2fr_1fr] landscape:items-start landscape:gap-5 landscape:p-4 lg:landscape:gap-8 lg:landscape:p-8"
    : "max-w-3xl lg:py-4";

  return (
    <div className="relative min-h-0 flex-1">
      <div
        className="scrollbar-mouse-only h-full touch-pan-y touch-pinch-zoom select-none overflow-y-auto overflow-x-hidden overscroll-y-contain"
        {...handlers}
      >
        <div
          ref={layerRef}
          className="transition-transform duration-200 ease-out motion-reduce:transition-none"
        >
          <div className={`mx-auto ${layout} ${slideIn}`}>
            {photo && (
              <div className="sticky top-0 z-10 landscape:static">
                <ExamPhoto
                  src={photo}
                  alt={q.question}
                  className="landscape:rounded-card"
                />
              </div>
            )}
            <div
              className={`space-y-3 px-4 pt-3.5 pb-5 sm:px-6 lg:space-y-4 ${photo ? "landscape:p-0" : ""}`}
            >
              <h1 className="font-georgian text-base leading-snug font-semibold sm:text-lg lg:text-xl lg:leading-snug">
                {q.question}
              </h1>
              <ExamAnswerList exam={exam} />
              <div ref={endRef} className="h-px" />
            </div>
          </div>
        </div>
      </div>

      {hasMoreBelow && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 flex h-12 items-end justify-center bg-linear-to-t from-surface to-transparent pb-1"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line bg-surface text-fg shadow-raised">
            <LineIcon name="arrowDown" className="h-4 w-4" />
          </span>
        </div>
      )}

      {/* Says the verdict to screen readers. */}
      <p role="status" className="sr-only">
        {isGraded && t("questionState", { number: nav.index + 1, state })}
      </p>
    </div>
  );
}
