"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { getPlanPreview } from "@/api/studyPlans";
import { AppCategoryTiles } from "@/components/AppParts/AppCategoryTiles";
import { AppFacts } from "@/components/AppParts/AppFacts";
import { AppMessage } from "@/components/AppParts/AppMessage";
import { PlanSaveNotice } from "@/components/StudyPlan/PlanSaveNotice";
import {
  STUDY_PLAN_PRESET_DAYS,
  STUDY_PLAN_RECOMMENDED_DAYS,
} from "@/CONSTS/studyPlan";
import { examCtaPillBase } from "@/layoutComponents/Header/headerStyles";
import type { StudyPlanPreview } from "@/lib/types/studyPlan";
import { usePlanRequest } from "@/utills/helpers/hooks/usePlanRequest";
import { useSavedTickets } from "@/utills/helpers/hooks/useSavedTickets";
import { useSettledValue } from "@/utills/helpers/hooks/useSettledValue";
import {
  useStudyPlan,
  type StudyPlanChoice,
} from "@/utills/helpers/hooks/useStudyPlan";
import { withPlace } from "@/utills/helpers/ticketDeck";
import { AppPlanFrame } from "./AppPlanFrame";
import { AppPlanLength } from "./AppPlanLength";

/** The slider passes many lengths on its way: only the one it stops at is asked for. */
const LENGTH_SETTLES_MS = 250;

type AppPlanChooserProps = { onStart: (choice: StudyPlanChoice) => void };

/** No plan yet: the category, how many days, what that means a day, one button. */
export function AppPlanChooser({ onStart }: AppPlanChooserProps) {
  const t = useTranslations("StudyPlan");
  const tApp = useTranslations("AppPlan");
  const { mode, offline, saveFailed } = useStudyPlan();
  const { saved, save } = useSavedTickets();
  const [days, setDays] = useState<number>(STUDY_PLAN_RECOMMENDED_DAYS);
  const askedDays = useSettledValue(days, LENGTH_SETTLES_MS);

  const categoryId = saved?.filter.categoryId ?? null;
  const request = usePlanRequest(
    categoryId == null ? null : `${categoryId}:${askedDays}`,
    () => getPlanPreview(categoryId!, { days: askedDays }),
  );
  if (!saved || categoryId == null) return null;

  // The numbers of the last choice stay until the new ones are here, but can't be started.
  const preview = request.latest;
  const canStart = request.data != null && askedDays === days;
  // The learner has one category in the whole app: the tickets and the exam go on with it too.
  const chooseCategory = (next: number) =>
    save(withPlace(saved, { categoryId: next, subjectId: null }));
  const start = () => {
    if (!request.data) return;
    const { dayCount, startDay, examDay } = request.data;
    onStart({ categoryId, dayCount, startDay, examDay });
  };

  return (
    <AppPlanFrame>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <p className="bg-hero px-4 py-4 text-body leading-snug text-on-hero">
          {t("subtitle")}
        </p>
        <div className="pt-4">
          <AppCategoryTiles value={categoryId} onChange={chooseCategory} />
        </div>
        <AppPlanLength days={days} onChange={setDays} />
        {request.error != null && (
          <AppMessage
            text={t("error")}
            action={{ label: t("retry"), onClick: request.retry }}
          />
        )}
        {preview && <PlanFacts preview={preview} />}
        <PlanSaveNotice
          mode={mode}
          offline={offline}
          saveFailed={saveFailed}
          guestNote={tApp("savedOnPhone")}
          className="px-4 pb-4"
        />
      </div>
      <div className="shrink-0 px-4 pt-2 pb-3">
        <button
          type="button"
          onClick={start}
          disabled={!canStart}
          className={`h-14 w-full text-lg active:scale-98 disabled:delay-300 ${examCtaPillBase}`}
        >
          {t("startPlan")}
        </button>
      </div>
    </AppPlanFrame>
  );
}

/** What the chosen length asks for, and its price if it is a short one. */
function PlanFacts({ preview }: { preview: StudyPlanPreview }) {
  const t = useTranslations("StudyPlan");
  const tApp = useTranslations("AppPlan");
  const { minutesPerDayAvg, optionalQuestions, totalQuestions } = preview;
  const tickets = totalQuestions - optionalQuestions;
  const facts = [
    {
      value: minutesPerDayAvg,
      unit: tApp("minutesADay", { count: minutesPerDayAvg }),
    },
    { value: tickets, unit: tApp("ticketsUnit", { count: tickets }) },
  ];

  return (
    <>
      <AppFacts facts={facts} />
      <div className="space-y-2 px-4 pb-4 text-sm text-fg-muted">
        {preview.intensive && (
          <p>
            {t("intensiveWarning", {
              intensive: STUDY_PLAN_PRESET_DAYS[0],
              recommended: STUDY_PLAN_RECOMMENDED_DAYS,
            })}
          </p>
        )}
        {optionalQuestions > 0 && (
          <p>{t("shortPlanNote", { count: optionalQuestions })}</p>
        )}
      </div>
    </>
  );
}
