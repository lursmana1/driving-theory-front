"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { LineIcon } from "@/components/Icon/LineIcon";
import BottomSheet from "@/components/ui/BottomSheet";
import { getLocalizedSubjects } from "@/CONSTS/subjects";
import type { ExamTopics } from "@/utills/helpers/examTopics";
import { useCategorySubjects } from "@/utills/helpers/hooks/useCategorySubjects";
import { AppExamTopicsSheet } from "./AppExamTopicsSheet";

type AppExamTopicsRowProps = {
  categoryId: number;
  topics: ExamTopics;
  onChoose: (topics: ExamTopics) => void;
};

/** „საკითხები … ყველა საკითხი ›“: a tap opens the list. Key it by the category. */
export function AppExamTopicsRow({
  categoryId,
  topics,
  onChoose,
}: AppExamTopicsRowProps) {
  const t = useTranslations("AppExam");
  const tTickets = useTranslations("Tickets");
  const tClose = useTranslations("AppTickets")("close");
  const locale = useLocale();
  const counted = useCategorySubjects(categoryId, locale);
  /** `visit` counts the openings: each one starts from the choice in use, not from an abandoned one. */
  const [sheet, setSheet] = useState({ open: false, visit: 0 });

  const subjects = counted ?? getLocalizedSubjects(locale);
  const value = topics
    ? `${topics.length} / ${subjects.length}`
    : tTickets("allSubjects");

  const openSheet = () =>
    setSheet(({ visit }) => ({ open: true, visit: visit + 1 }));
  const closeSheet = () => setSheet(({ visit }) => ({ open: false, visit }));
  const choose = (next: ExamTopics) => {
    closeSheet();
    onChoose(next);
  };

  return (
    <>
      <button
        type="button"
        onClick={openSheet}
        aria-haspopup="dialog"
        className="mt-2 flex min-h-13 w-full items-center gap-2 px-4 text-body active:bg-surface-sunken"
      >
        <span className="text-fg-muted">{tTickets("subjects")}</span>
        <span className="ml-auto font-semibold">{value}</span>
        <LineIcon
          name="chevronDown"
          className="h-4.5 w-4.5 -rotate-90 text-fg-muted"
        />
      </button>
      <BottomSheet
        open={sheet.open}
        onClose={closeSheet}
        label={t("chooseTopics")}
        closeLabel={tClose}
        dimmed
      >
        {sheet.visit > 0 && (
          <AppExamTopicsSheet
            key={sheet.visit}
            categoryId={categoryId}
            subjects={subjects}
            isCounted={!!counted}
            topics={topics}
            onChoose={choose}
          />
        )}
      </BottomSheet>
    </>
  );
}
