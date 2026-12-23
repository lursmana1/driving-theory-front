"use client";

import { useCallback, useState } from "react";
import { useTranslations } from "next-intl";
import { outlinePillBase } from "@/layoutComponents/Header/headerStyles";
import { PlanConfirmSheet } from "./PlanPrimitives";

/** "New plan" next to the page title; asks first, because it puts the running plan away. */
export function PlanNewButton({ onReset }: { onReset: () => void }) {
  const t = useTranslations("StudyPlan");
  const [confirming, setConfirming] = useState(false);
  const close = useCallback(() => setConfirming(false), []);
  return (
    <>
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className={`h-11 shrink-0 px-3 text-sm sm:px-5 ${outlinePillBase}`}
      >
        {t("newPlan")}
      </button>
      <PlanConfirmSheet
        open={confirming}
        title={t("resetPlan")}
        body={t("resetConfirm")}
        stayLabel={t("resetNo")}
        leaveLabel={t("resetYes")}
        onStay={close}
        onLeave={onReset}
      />
    </>
  );
}
