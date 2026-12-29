"use client";

import { useEffect, useRef, type ReactNode } from "react";
import ExamQuestionPane from "@/components/ExamQuiz/ExamQuestionPane";
import SignLinkedText, {
  type SignLinkedTextProps,
} from "@/components/Signs/SignLinkedText";
import type { SignShape } from "@/lib/types/signs";
import { AppStepBar } from "./AppStepBar";

export type AppCardContent = {
  id: string;
  image: string | null;
  /** Left out: one sign. */
  shape?: SignShape;
  /** Of a sign, above its name. */
  number: string | null;
  title: string;
  text: string | null;
};

const WIDE_CLASS = "mx-4 aspect-2/1 w-full max-w-md";

const PICTURE = {
  // Lower on a small phone, so that the text starts on the first screen.
  sign: { width: 192, height: 192, className: "h-[min(12rem,30dvh)] w-48" },
  marking: { width: 400, height: 200, className: WIDE_CLASS },
  // Small black numbers under its signs: the plate keeps them readable in the dark theme.
  sheet: {
    width: 400,
    height: 200,
    className: `${WIDE_CLASS} rounded-xs bg-plate`,
  },
} satisfies Record<SignShape, object>;

type AppCardProps = {
  card: AppCardContent;
  /** Which side the card slides in from. */
  direction: "next" | "prev";
  onPrev?: () => void;
  onNext: () => void;
  /** Instead of „შემდეგი“. */
  nextLabel?: string;
  /** What a sign's number in the text opens. */
  signLinks?: Pick<SignLinkedTextProps, "exceptSlug" | "onOpenSign">;
  /** In the row under the card: „listen“. */
  children?: ReactNode;
};

/** One sign, marking or rule across the screen, in the plan's lessons and in the signs. Key it by the card. */
export function AppCard({
  card,
  direction,
  onPrev,
  onNext,
  nextLabel,
  signLinks,
  children,
}: AppCardProps) {
  const { id, image, shape = "sign", number, title, text } = card;
  const titleRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => titleRef.current?.focus({ preventScroll: true }), []);

  const { className: pictureClass, ...pictureSize } = PICTURE[shape];

  return (
    <>
      <ExamQuestionPane
        questionId={id}
        direction={direction}
        onPrev={onPrev}
        onNext={onNext}
      >
        {image && (
          <div className="flex justify-center bg-surface-muted py-6">
            {/* eslint-disable-next-line @next/next/no-img-element -- static sign SVG */}
            <img
              src={image}
              alt=""
              {...pictureSize}
              className={`min-w-0 object-contain ${pictureClass}`}
            />
          </div>
        )}
        <div className="px-4 pt-4 pb-6">
          {number && (
            <p className="text-sm font-semibold text-accent tabular-nums">
              {number}
            </p>
          )}
          <h2
            ref={titleRef}
            tabIndex={-1}
            className="text-xl leading-snug font-bold outline-none"
          >
            {title}
          </h2>
          {text && (
            <p className="mt-2 text-body leading-relaxed text-fg-muted">
              <SignLinkedText text={text} {...signLinks} />
            </p>
          )}
        </div>
      </ExamQuestionPane>
      <AppStepBar onPrev={onPrev} onNext={onNext} nextLabel={nextLabel}>
        {children}
      </AppStepBar>
    </>
  );
}
