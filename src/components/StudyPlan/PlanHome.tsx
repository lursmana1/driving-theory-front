"use client";

import { useCallback, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { getPlanPreview } from "@/api/studyPlans";
import { STUDY_PLAN_SHIFT_MAX_DAYS } from "@/CONSTS/studyPlan";
import type { PlanDay, SavedStudyPlan } from "@/lib/types/studyPlan";
import {
  currentDayIndex,
  dayStatus,
  daysBehind,
  extraRoundDone,
  isDayDone,
  extraTicketsDone,
  planCoverage,
  daysToMove,
  shownDay,
} from "@/utills/helpers/studyPlanProgress";
import { examCtaPillBase } from "@/layoutComponents/Header/headerStyles";
import { ProfileSectionSpinner } from "@/components/Profile/ProfileSectionSpinner";
import { AdSlot } from "@/components/AdSlot/AdSlot";
import { usePlanRequest } from "@/utills/helpers/hooks/usePlanRequest";
import { useStudyDay } from "@/utills/helpers/hooks/useStudyDay";
import { usePlanSync } from "@/utills/helpers/hooks/usePlanSync";
import { LineIcon } from "@/components/Icon/LineIcon";
import { PlanDayList } from "./PlanDayList";
import { PlanHero } from "./PlanHero";
import {
  PlanConfirmSheet,
  PlanLoadError,
  PlanProgressBar,
  PlanStickyBar,
  PlanUpdatedNotice,
} from "./PlanPrimitives";
import { PlanSaveNotice, type PlanSaveState } from "./PlanSaveNotice";
import { PlanFoldCard } from "./PlanFold";
import { PlanReadiness, useMockStreak } from "./PlanReadiness";
import { PlanTopics } from "./PlanTopics";
import { planTopics } from "@/utills/helpers/planTopics";
import { PlanBehindNotice } from "./PlanBehindNotice";

type PlanHomeProps = {
  plan: SavedStudyPlan;
  onReset: () => void;
  /** Move the remaining days later by this many days (behind the plan). */
  onMove: (behind: number) => void;
  save: PlanSaveState;
};

/** Plan home: today's day as a hero, the day timeline, a mock-exam card. */
export function PlanHome({ plan, onReset, onMove, save }: PlanHomeProps) {
  const t = useTranslations("StudyPlan");
  const today = useStudyDay();
  const [confirmReset, setConfirmReset] = useState(false);
  const closeReset = useCallback(() => setConfirmReset(false), []);
  const mockStreak = useMockStreak(plan.categoryId);
  const request = usePlanRequest(`${plan.categoryId}:${plan.dayCount}`, () =>
    getPlanPreview(plan.categoryId, { days: plan.dayCount }),
  );
  const preview = request.data;
  const updatedDays = usePlanSync(plan, preview?.days);

  if (request.error) {
    return <PlanLoadError onRetry={request.retry} className="py-10" />;
  }
  if (!preview) return <ProfileSectionSpinner label={t("loading")} />;

  const days = preview.days;
  const current = currentDayIndex(plan, days);
  const currentDay = current != null ? days[current] : null;
  const doneCount = days.filter((d) => isDayDone(plan, d)).length;
  const dateOf = (day: PlanDay) => shownDay(plan, day);
  const behind = daysBehind(plan, days, today);
  const moveBy = daysToMove(plan, days, today);
  const currentOpen =
    current != null && dayStatus(plan, days, current, today) === "open";
  const extraDone = extraTicketsDone(plan, days);
  const seen = planCoverage(plan, days);
  const total = preview.totalQuestions;
  const learned = planTopics(plan, days);

  return (
    <div className="space-y-6">
      <PlanHero
        plan={plan}
        days={days}
        currentDay={currentDay}
        currentOpen={currentOpen}
        today={today}
        doneCount={doneCount}
        seen={seen}
        total={total}
        isBehind={behind > 0}
      />

      <PlanUpdatedNotice days={updatedDays} />

      {behind > 0 && (
        <PlanBehindNotice
          plan={plan}
          dayCount={days.length}
          behind={behind}
          moveBy={moveBy}
          canMove={(plan.shift ?? 0) + moveBy <= STUDY_PLAN_SHIFT_MAX_DAYS}
          onMove={() => onMove(moveBy)}
        />
      )}

      {/* Phones: the days come right after the hero; everything about progress follows them. */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* min-w-0: a grid column must not grow to the one-line day summaries. */}
        <div className="min-w-0 lg:col-span-2">
          <PlanDayList
            days={days}
            dateOf={dateOf}
            currentIndex={currentOpen ? current : null}
            statusOf={(day) => dayStatus(plan, days, day.index, today)}
            extraDoneOf={(day) => extraRoundDone(plan, day)}
          />
        </div>

        {/* The column stretches to the day list's height so the partner card at its end can stick: the info scrolls
            away, the card stays in view for the whole list (owner 12-17: the clicks come from here). On phones the
            column follows the day list, so the card sits lower. */}
        <div className="space-y-4">
          <PlanFoldCard>
            <PlanReadiness
              streak={mockStreak}
              seen={seen}
              total={total}
              daysDone={doneCount}
              dayCount={days.length}
            />
            <PlanTopics
              finished={learned.finished}
              total={learned.all.length}
            />
          </PlanFoldCard>
          {preview.optionalQuestions > 0 && (
            <section className="space-y-2 rounded-card border border-accent/40 bg-accent-soft/40 p-4 shadow-card">
              <p className="flex items-center gap-2 text-sm font-semibold text-fg">
                <LineIcon name="star" className="h-4 w-4 text-accent" />
                {t("extraSectionTitle")}
              </p>
              <PlanProgressBar
                value={extraDone}
                max={preview.optionalQuestions}
                className="h-1.5"
                label={t("extraProgressBody", {
                  done: extraDone,
                  total: preview.optionalQuestions,
                })}
              />
              <p className="text-xs text-fg-muted">
                {t("extraProgressBody", {
                  done: extraDone,
                  total: preview.optionalQuestions,
                })}
              </p>
            </section>
          )}

          <section className="space-y-2 rounded-card border border-line bg-surface-muted p-4 text-xs text-fg-subtle">
            <p>{t("dayRule")}</p>
            <PlanSaveNotice {...save} />
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="min-h-11 font-medium text-fg-muted underline-offset-2 hover:text-fg hover:underline"
            >
              {t("resetPlan")}
            </button>
          </section>
          <AdSlot slot="plan" className="lg:sticky lg:top-24" />
        </div>
      </div>

      {currentDay && currentOpen && (
        <PlanStickyBar>
          <Link
            href={`/plan/day/${currentDay.index}`}
            className={`inline-flex h-12 w-full items-center justify-center gap-2 text-base shadow-raised ${examCtaPillBase}`}
          >
            {t("startDay", { n: currentDay.index + 1 })}
            <LineIcon name="arrowRight" className="h-5 w-5" />
          </Link>
        </PlanStickyBar>
      )}
      <PlanConfirmSheet
        open={confirmReset}
        title={t("resetPlan")}
        body={t("resetConfirm")}
        stayLabel={t("resetNo")}
        leaveLabel={t("resetYes")}
        onStay={closeReset}
        onLeave={onReset}
      />
    </div>
  );
}
