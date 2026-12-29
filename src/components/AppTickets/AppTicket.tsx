"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AppQuestion } from "@/components/AppParts/AppQuestion";
import { AppStepBar } from "@/components/AppParts/AppStepBar";
import BottomSheet from "@/components/ui/BottomSheet";
import { outlinePillBase } from "@/layoutComponents/Header/headerStyles";
import {
  getAiTutorText,
  getQuestionAudioUrl,
  type ExamQuestion,
} from "@/lib/types/exam";
import { getAnswers } from "@/utills/helpers/getAnswers";
import { usePracticeAnswers } from "@/utills/helpers/hooks/usePracticeAnswers";
import { useTicketAnswers } from "@/utills/helpers/hooks/useTicketAnswers";
import {
  AppTicketExplanation,
  type TicketResult,
} from "./AppTicketExplanation";
import { AppTicketPhoto } from "./AppTicketPhoto";

/** `late`: opened by a wrong answer, a moment after the answers have changed colour. */
type SheetState = "neverOpened" | "open" | "late" | "closed";

type AppTicketProps = {
  question: ExamQuestion;
  picked: string | null;
  /** Left out for a ticket that is already answered (the mistakes of an exam). */
  onPick?: (key: string) => void;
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
  const { remember } = useTicketAnswers();
  const [sheet, setSheet] = useState<SheetState>("neverOpened");

  const id = String(question.id);
  const correct = question.correct_answer;
  const result = ticketResult(picked, correct);
  const explanation =
    getAiTutorText(question) || question.question_explained?.trim();
  const rightText = getAnswers(question).find(
    (answer) => answer.key === correct,
  )?.text;

  const pick = (key: string) => {
    if (picked) return;
    onPick?.(key);
    remember(question, key === correct);
    void recordAnswer(Number(question.id), key);
    if (key !== correct && explanation) setSheet("late");
  };

  const photo = !!question.hasImg && question.img && (
    <AppTicketPhoto
      questionId={id}
      src={question.img}
      alt={question.question}
      answered={!!picked}
    />
  );

  return (
    <>
      <AppQuestion
        question={question}
        photo={photo}
        picked={picked}
        onPick={pick}
        // A wrong answer opens the sheet, which is read out.
        status={result === "right" ? t("right") : ""}
        direction={direction}
        onPrev={onPrev}
        onNext={onNext}
      />

      <AppStepBar onPrev={onPrev} onNext={onNext}>
        {explanation && (
          <button
            type="button"
            onClick={() => setSheet("open")}
            className={`h-12 shrink-0 px-4 ${outlinePillBase}`}
          >
            {t("explanation")}
          </button>
        )}
      </AppStepBar>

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
