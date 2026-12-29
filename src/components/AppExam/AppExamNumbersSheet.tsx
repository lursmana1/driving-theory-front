import { useTranslations } from "next-intl";
import { Switch } from "@/components/ui/Switch";
import type { ExamSession } from "@/utills/helpers/hooks/exam";
import { AppExamNumbers } from "./AppExamNumbers";

type AppExamNumbersSheetProps = { session: ExamSession; onClose: () => void };

const every = () => true;

/** The sheet's content: mistakes so far, every question to go to, auto-next. */
export function AppExamNumbersSheet({
  session,
  onClose,
}: AppExamNumbersSheetProps) {
  const t = useTranslations("AppExam");
  const tExam = useTranslations("Exam");
  const { nav, numberStates, mistake, examRules } = session;

  const open = (index: number) => {
    nav.goTo(index);
    onClose();
  };

  return (
    <>
      <div className="flex shrink-0 items-baseline justify-between gap-3 px-4 pb-3">
        <h2 className="text-lg font-bold">{t("questions")}</h2>
        <p className="text-sm font-semibold text-danger tabular-nums">
          {t("mistakes", { count: mistake, max: examRules.maxMistakes })}
        </p>
      </div>
      {/* 40 questions don't fit on a small phone. The padding leaves room for the ring. */}
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-1 pb-4">
        <AppExamNumbers
          states={numberStates}
          current={nav.index}
          canOpen={every}
          onOpen={open}
        />
      </div>
      <div className="shrink-0 border-t border-line px-4 pt-3 pb-safe-sheet text-sm font-semibold">
        <Switch
          checked={session.autoAdvance}
          onChange={session.handleAutoAdvanceChange}
        >
          {tExam("autoAdvance")}
        </Switch>
      </div>
    </>
  );
}
