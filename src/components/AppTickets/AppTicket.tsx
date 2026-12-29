"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import ExamQuestionPane from "@/components/ExamQuiz/ExamQuestionPane";
import QuizButton from "@/components/QuizButton/QuizButton";
import BottomSheet from "@/components/ui/BottomSheet";
import { outlinePillBase } from "@/layoutComponents/Header/headerStyles";
import {
  getAiTutorText,
  getQuestionAudioUrl,
  type ExamQuestion,
} from "@/lib/types/exam";
import { getAnswers } from "@/utills/helpers/getAnswers";
import { usePracticeAnswers } from "@/utills/helpers/hooks/usePracticeAnswers";
import {
  AppTicketExplanation,
  type TicketResult,
} from "./AppTicketExplanation";
import { AppTicketPhoto } from "./AppTicketPhoto";
import { AppTicketsBar } from "./AppTicketsBar";

/** `late`: opened by a wrong answer, a moment after the answers have changed colour. */
type SheetState = "neverOpened" | "open" | "late" | "closed";

type AppTicketProps = {
  question: ExamQuestion;
  picked: string | null;
  onPick: (key: string) => void;
  /** Which side the ticket slides in from. */
  direction: "next" | "prev";
  onPrev?: () => void;
  onNext?: () => void;
};

function ticketResult(picked: string | null, correct: string): TicketResult {
  if (!picked) return "unanswered";
  return picked === correct ? "right" : "wrong";
}

/** One ticket filling the app's screen. Key it by the ticket: it starts with a closed explanation. */
export function AppTicket({
  question,
  picked,
  onPick,
  direction,
  onPrev,
  onNext,
}: AppTicketProps) {
  const t = useTranslations("AppTickets");
  const { recordAnswer } = usePracticeAnswers();
  const [sheet, setSheet] = useState<SheetState>("neverOpened");
  const questionRef = useRef<HTMLParagraphElement>(null);

  const id = String(question.id);
  const correct = question.correct_answer;
  const answers = getAnswers(question);
  const result = ticketResult(picked, correct);
  const explanation =
    getAiTutorText(question) || question.question_explained?.trim();
  const rightText = answers.find((answer) => answer.key === correct)?.text;

  // The „next“ that was tapped is gone with the last ticket: go on from the new question.
  useEffect(() => {
    questionRef.current?.focus({ preventScroll: true });
  }, []);

  const pick = (key: string) => {
    if (picked) return;
    onPick(key);
    void recordAnswer(Number(question.id), key);
    if (key !== correct && explanation) setSheet("late");
  };

  return (
    <>
      <ExamQuestionPane
        questionId={id}
        direction={direction}
        onPrev={onPrev}
        onNext={onNext}
      >
        {!!question.hasImg && question.img && (
          <AppTicketPhoto
            questionId={id}
            src={question.img}
            alt={question.question}
            answered={!!picked}
          />
        )}
        <div className="space-y-2 px-4 pt-3 pb-2">
          <p
            ref={questionRef}
            tabIndex={-1}
            className="text-body leading-snug font-semibold outline-none"
          >
            {question.question}
          </p>
          {answers.map((answer) => (
            <QuizButton
              key={answer.key}
              compact
              selectAnswer={pick}
              answerKey={answer.key}
              answerText={answer.text ?? ""}
              selectedAnswer={picked ?? ""}
              correctAnswer={correct}
            />
          ))}
          {/* The colours alone say nothing to a screen reader; a wrong answer opens the sheet, which is read out. */}
          <p role="status" className="sr-only">
            {result === "right" && t("right")}
          </p>
        </div>
      </ExamQuestionPane>

      <AppTicketsBar onPrev={onPrev} onNext={onNext}>
        {explanation && (
          <button
            type="button"
            onClick={() => setSheet("open")}
            className={`h-12 shrink-0 px-4 ${outlinePillBase}`}
          >
            {t("explanation")}
          </button>
        )}
      </AppTicketsBar>

      <BottomSheet
        open={sheet === "open" || sheet === "late"}
        late={sheet === "late"}
        onClose={() => setSheet("closed")}
        label={t("explanation")}
        closeLabel={t("close")}
      >
        {sheet !== "neverOpened" && explanation && (
          <AppTicketExplanation
            questionId={id}
            result={result}
            rightAnswer={{ key: correct, text: rightText ?? "" }}
            text={explanation}
            audioUrl={getQuestionAudioUrl(question)}
            onNext={onNext}
          />
        )}
      </BottomSheet>
    </>
  );
}
