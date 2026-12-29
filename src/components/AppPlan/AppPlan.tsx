"use client";

import { useTranslations } from "next-intl";
import { AppMessage } from "@/components/AppParts/AppMessage";
import { useStudyPlan } from "@/utills/helpers/hooks/useStudyPlan";
import { AppPlanChooser } from "./AppPlanChooser";
import { AppPlanCourse } from "./AppPlanCourse";
import { AppPlanFrame, AppPlanSkeleton } from "./AppPlanFrame";

/** `/app/plan`: choosing a plan until there is one, then its day. */
export default function AppPlan() {
  const t = useTranslations("StudyPlan");
  const { plan, ready, unreachable, retry, start } = useStudyPlan();

  // No copy on this phone: choosing here could replace a plan the account already has.
  if (ready && unreachable) {
    return (
      <AppPlanFrame>
        <AppMessage
          text={t("error")}
          action={{ label: t("retry"), onClick: retry }}
        />
      </AppPlanFrame>
    );
  }
  if (!ready) {
    return (
      <AppPlanFrame>
        <AppPlanSkeleton />
      </AppPlanFrame>
    );
  }
  if (!plan) return <AppPlanChooser onStart={start} />;
  return (
    <AppPlanCourse
      key={`${plan.categoryId}:${plan.dayCount}:${plan.startDay}`}
      plan={plan}
    />
  );
}
