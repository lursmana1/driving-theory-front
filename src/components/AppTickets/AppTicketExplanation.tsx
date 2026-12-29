import { useTranslations } from "next-intl";
import { LineIcon } from "@/components/Icon/LineIcon";
import { QuestionAudioButton } from "@/components/QuestionAudio/QuestionAudioButton";
import SignLinkedText from "@/components/Signs/SignLinkedText";
import { AppNextButton } from "@/components/AppParts/AppStepBar";

export type TicketResult = "unanswered" | "right" | "wrong";

type AppTicketExplanationProps = {
  questionId: string;
  result: TicketResult;
  /** „2. ლურჯი მსუბუქი ავტომობილის მძღოლი“, for a wrong answer. */
  rightAnswer: { key: string; text: string };
  text: string;
  audioUrl: string | null;
  onNext?: () => void;
};

const HEADING = {
  unanswered: { label: "explanation", icon: null, tone: "text-fg" },
  right: { label: "right", icon: "check", tone: "text-success" },
  wrong: { label: "wrong", icon: "x", tone: "text-danger" },
} as const satisfies Record<TicketResult, object>;

/** What the sheet over a ticket says: right or wrong, the right answer and why. */
export function AppTicketExplanation({
  questionId,
  result,
  rightAnswer,
  text,
  audioUrl,
  onNext,
}: AppTicketExplanationProps) {
  const t = useTranslations("AppTickets");
  const { label, icon, tone } = HEADING[result];

  return (
    <>
      <div className="min-h-0 overflow-y-auto overscroll-contain px-4 pb-3">
        <h2 className={`flex items-center gap-2 text-lg font-bold ${tone}`}>
          {icon && (
            <LineIcon name={icon} strokeWidth={2.5} className="h-5 w-5" />
          )}
          {t(label)}
        </h2>
        {result === "wrong" && (
          <p className="mt-1 text-sm font-semibold">
            {t("rightAnswer", rightAnswer)}
          </p>
        )}
        <p className="mt-2 text-sm leading-relaxed">
          <SignLinkedText text={text} />
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2 px-4 pt-1 pb-safe-sheet">
        {audioUrl && (
          <QuestionAudioButton
            id={`app-ticket-audio-${questionId}`}
            src={audioUrl}
            tone="surface"
          />
        )}
        <AppNextButton onClick={onNext} />
      </div>
    </>
  );
}
