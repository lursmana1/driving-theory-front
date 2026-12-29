"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AppConfirmSheet } from "@/components/AppParts/AppConfirmSheet";
import { LineIcon } from "@/components/Icon/LineIcon";
import BottomSheet from "@/components/ui/BottomSheet";
import type { StudyPlanPreview } from "@/lib/types/studyPlan";
import type { PlanDayView } from "@/utills/helpers/planDayView";
import { AppPlanAllDays } from "./AppPlanAllDays";

type AppPlanMenuProps = {
  view: PlanDayView;
  preview: StudyPlanPreview;
  onDay: (index: number) => void;
  onNewPlan: () => void;
};

/** „28 დღე ⌄“ in the top row: every day, the progress and a new plan, in a sheet. */
export function AppPlanMenu({
  view,
  preview,
  onDay,
  onNewPlan,
}: AppPlanMenuProps) {
  const t = useTranslations("StudyPlan");
  const tApp = useTranslations("AppPlan");
  const tClose = useTranslations("AppTickets")("close");
  /** `wasOpened`: what is in the sheet asks the server for the exams, so not before it is needed. */
  const [sheet, setSheet] = useState({ open: false, wasOpened: false });
  const [confirmingReset, setConfirmingReset] = useState(false);

  const closeSheet = () => setSheet({ open: false, wasOpened: true });
  const openDay = (index: number) => {
    closeSheet();
    onDay(index);
  };
  const askReset = () => {
    closeSheet();
    setConfirmingReset(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setSheet({ open: true, wasOpened: true })}
        aria-haspopup="dialog"
        className="ml-auto flex h-11 shrink-0 items-center gap-1 text-sm font-semibold text-accent"
      >
        {tApp("days", { count: view.days.length })}
        <LineIcon name="chevronDown" className="h-4 w-4" />
      </button>

      <BottomSheet
        open={sheet.open}
        onClose={closeSheet}
        label={t("title")}
        closeLabel={tClose}
        dimmed
      >
        {sheet.wasOpened && (
          <AppPlanAllDays
            view={view}
            preview={preview}
            onDay={openDay}
            onNewPlan={askReset}
          />
        )}
      </BottomSheet>
      <AppConfirmSheet
        open={confirmingReset}
        title={t("resetPlan")}
        text={t("resetConfirm")}
        stay={{
          label: t("resetNo"),
          onClick: () => setConfirmingReset(false),
        }}
        leave={{ label: t("resetYes"), onClick: onNewPlan }}
        closeLabel={tClose}
      />
    </>
  );
}
