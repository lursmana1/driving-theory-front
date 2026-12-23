"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { useStudyPlan } from "@/utills/helpers/hooks/useStudyPlan";
import { ProfileSectionSpinner } from "@/components/Profile/ProfileSectionSpinner";
import { PlanHistoryList } from "./PlanHistoryList";
import { PlanPicker } from "./PlanPicker";
import { PlanHome } from "./PlanHome";
import { PlanLoadError } from "./PlanPrimitives";

type StudyPlanPageClientProps = {
  initialCategoryId: number;
  /** Server-rendered content shown under the picker / plan home (`PlanAbout`). */
  children?: ReactNode;
};

/** `/plan`: the picker until a plan is started, then the plan home. */
export default function StudyPlanPageClient({
  initialCategoryId,
  children,
}: StudyPlanPageClientProps) {
  const t = useTranslations("StudyPlan");
  const {
    plan,
    ready,
    mode,
    offline,
    unreachable,
    saveFailed,
    retry,
    start,
    reset,
    movePlan,
  } = useStudyPlan();
  const save = { mode, offline, saveFailed };

  return (
    <main className="section space-y-5 pt-6 pb-28 font-georgian sm:pt-8 lg:pb-8">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold text-fg sm:text-3xl">{t("title")}</h1>
        {/* What the course is: for someone choosing a plan, not every day for someone on it. */}
        {!plan && <p className="text-sm text-fg-muted">{t("subtitle")}</p>}
      </header>
      {!ready ? (
        <ProfileSectionSpinner label={t("loading")} />
      ) : unreachable ? (
        // No copy in this browser: the picker here could replace a plan the
        // account already has.
        <PlanLoadError onRetry={retry} className="py-10" />
      ) : plan ? (
        <PlanHome plan={plan} onReset={reset} onMove={movePlan} save={save} />
      ) : (
        <>
          <PlanPicker
            initialCategoryId={initialCategoryId}
            save={save}
            onStart={(preview) =>
              start({
                categoryId: preview.categoryId,
                dayCount: preview.dayCount,
                startDay: preview.startDay,
                examDay: preview.examDay,
              })
            }
          />
          <PlanHistoryList mode={mode} />
        </>
      )}
      {/* The server-rendered "how it works" text stays in the HTML (crawlers), but is shown only once the picker or
          plan home above it has rendered: otherwise it sits at the top first and jumps ~2,600 px down on phones
          (CLS 0.36–0.77 on a first visit). Someone with a plan already knows how it works. */}
      {children ? <div className={ready && !plan ? undefined : "hidden"}>{children}</div> : null}
    </main>
  );
}
