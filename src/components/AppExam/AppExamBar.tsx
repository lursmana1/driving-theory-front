"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AppStepBar } from "@/components/AppParts/AppStepBar";
import BottomSheet from "@/components/ui/BottomSheet";
import { outlinePillBase } from "@/layoutComponents/Header/headerStyles";
import type { ExamSession } from "@/utills/helpers/hooks/exam";
import { AppExamNumbersSheet } from "./AppExamNumbersSheet";

type AppExamBarProps = { session: ExamSession };

/** Under the question: previous, „7 / 30“ (opens every question's number), and on to the next unanswered one. */
export function AppExamBar({ session }: AppExamBarProps) {
  const t = useTranslations("AppExam");
  const tA11y = useTranslations("A11y");
  const tTickets = useTranslations("AppTickets");
  const [numbersOpen, setNumbersOpen] = useState(false);
  const { nav, nextOpen, numberStates } = session;
  const position = `${nav.index + 1} / ${numberStates.length}`;
  const closeNumbers = () => setNumbersOpen(false);

  return (
    <>
      <AppStepBar
        onPrev={nav.index > 0 ? nav.prev : undefined}
        onNext={nextOpen == null ? undefined : () => nav.goTo(nextOpen)}
      >
        <button
          type="button"
          onClick={() => setNumbersOpen(true)}
          aria-haspopup="dialog"
          aria-label={`${position}, ${tA11y("questionNumbers")}`}
          className={`h-12 min-w-24 shrink-0 px-4 tabular-nums ${outlinePillBase}`}
        >
          {position}
        </button>
      </AppStepBar>

      <BottomSheet
        open={numbersOpen}
        onClose={closeNumbers}
        label={t("questions")}
        closeLabel={tTickets("close")}
        dimmed
      >
        <AppExamNumbersSheet session={session} onClose={closeNumbers} />
      </BottomSheet>
    </>
  );
}
