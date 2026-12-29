"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AppRow } from "@/components/AppParts/AppRow";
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
      <div className="mt-2">
        <AppRow
          label={tTickets("subjects")}
          value={value}
          onClick={openSheet}
          opensSheet
        />
      </div>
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
