"use client";

import { useEffect, useRef, type ReactNode } from "react";
import ExamQuestionPane from "@/components/ExamQuiz/ExamQuestionPane";
import QuizButton from "@/components/QuizButton/QuizButton";
import type { ExamQuestion } from "@/lib/types/exam";
import { getAnswers } from "@/utills/helpers/getAnswers";

type AppQuestionProps = {
  question: ExamQuestion;
  photo: ReactNode;
  picked: string | null;
  /** The server's verdict, for an exam that keeps the right answer to itself until the end. */
  pickedIsCorrect?: boolean | null;
  /** An exam that says nothing until its end: no verdict, and another answer can still be picked. */
  undecided?: boolean;
  onPick: (key: string) => void;
  /** The verdict in words: the colours alone say nothing to a screen reader. */
  status: string;
  /** Which side the question slides in from. */
  direction: "next" | "prev";
  /** Swipe targets; left out where there is nothing before / after. */
  onPrev?: () => void;
  onNext?: () => void;
};

/** Photo, question and answers: the one part of the screen that scrolls. Key it by the question. */
export function AppQuestion({
  question,
  photo,
  picked,
  pickedIsCorrect,
  undecided = false,
  onPick,
  status,
  direction,
  onPrev,
  onNext,
}: AppQuestionProps) {
  const questionRef = useRef<HTMLParagraphElement>(null);

  // The button that was tapped can be gone with the last question: go on from the new one.
  useEffect(() => {
    questionRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <ExamQuestionPane
      questionId={question.id}
      direction={direction}
      onPrev={onPrev}
      onNext={onNext}
    >
      {photo}
      <div className="space-y-2 px-4 pt-3 pb-2">
        <p
          ref={questionRef}
          tabIndex={-1}
          className="text-body leading-snug font-semibold outline-none"
        >
          {question.question}
        </p>
        {getAnswers(question).map((answer) => (
          <QuizButton
            key={answer.key}
            compact
            selectAnswer={onPick}
            answerKey={answer.key}
            answerText={answer.text ?? ""}
            selectedAnswer={picked ?? ""}
            correctAnswer={undecided ? undefined : question.correct_answer}
            changeable={undecided}
            selectedCorrect={pickedIsCorrect}
          />
        ))}
        <p role="status" className="sr-only">
          {status}
        </p>
      </div>
    </ExamQuestionPane>
  );
}
