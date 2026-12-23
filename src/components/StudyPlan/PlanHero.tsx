"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { getCategoryById } from "@/CONSTS/categories";
import type { PlanDay, SavedStudyPlan } from "@/lib/types/studyPlan";
import { dayMistakes } from "@/utills/helpers/studyPlanProgress";
import { planStreak } from "@/utills/helpers/planStreak";
import { LineIcon } from "@/components/Icon/LineIcon";
import { PlanNextDay } from "./PlanNextDay";
import { PlanRing } from "./PlanRing";
import { PlanStreakChip } from "./PlanStreakChip";
import { daysBetween, formatPlanDayLong } from "./planDates";
import { useDayTopics } from "./planLabels";

type PlanHeroProps = {
  plan: SavedStudyPlan;
  days: readonly PlanDay[];
  /** The first unfinished day; null once the plan is finished. */
  currentDay: PlanDay | null;
  /** The current day can be started today. */
  currentOpen: boolean;
  /** Study day `YYYY-MM-DD`. */
  today: string;
  doneCount: number;
};

const buttonClass =
  "h-12 w-full items-center justify-center gap-2 rounded-control bg-surface px-4 text-base font-semibold text-fg shadow-card transition hover:bg-surface-muted sm:w-auto sm:px-7";

/** Top of the plan home: where the learner is and the one next thing to do. */
export function PlanHero({
  plan,
  days,
  currentDay,
  currentOpen,
  today,
  doneCount,
}: PlanHeroProps) {
  const t = useTranslations("StudyPlan");
  const locale = useLocale();
  const topicsOf = useDayTopics();

  const categoryName = getCategoryById(plan.categoryId)?.name;
  const position = currentDay
    ? t("dayOfTotal", { n: currentDay.index + 1, total: days.length })
    : t("statusDone");
  const topics = currentDay ? topicsOf(currentDay) : [];
  const streak = planStreak(plan, today);

  const daysToExam = plan.examDay ? daysBetween(today, plan.examDay) : null;
  const countdown =
    plan.examDay && daysToExam != null && daysToExam >= 0
      ? t("examCountdown", {
          days: daysToExam,
          date: formatPlanDayLong(plan.examDay, locale),
        })
      : null;

  const headline = () => {
    if (!currentDay) return t("planFinished");
    if (!currentOpen) return t("doneForToday");
    if (currentDay.kind === "review") return t("reviewDay");
    return t("todayHeadline", { count: topics.length });
  };

  /** The next thing to do. On phones an open day starts from the bar at the bottom of the screen instead. */
  const renderAction = () => {
    if (!currentDay) {
      return (
        <div className="mt-5 space-y-3">
          <p className="text-sm text-on-hero/85">{t("planFinishedBody")}</p>
          <Link
            href={`/exam?category=${plan.categoryId}`}
            className={`inline-flex ${buttonClass}`}
          >
            {t("meanwhileExam")}
            <LineIcon name="arrowRight" className="h-5 w-5" />
          </Link>
        </div>
      );
    }
    if (currentOpen) {
      return (
        <Link
          href={`/plan/day/${currentDay.index}`}
          className={`mt-5 hidden lg:inline-flex short:inline-flex ${buttonClass}`}
        >
          {t("startDay", { n: currentDay.index + 1 })}
          <LineIcon name="arrowRight" className="h-5 w-5" />
        </Link>
      );
    }
    const finished = currentDay.index - 1;
    return (
      <div className="mt-5">
        <PlanNextDay
          nextDay={currentDay}
          categoryId={plan.categoryId}
          mistakes={
            finished >= 0
              ? {
                  dayIndex: finished,
                  count: dayMistakes(plan, finished).length,
                }
              : undefined
          }
          tone="light"
        />
      </div>
    );
  };

  return (
    <section className="rounded-panel bg-hero p-5 text-on-hero shadow-raised sm:p-7">
      <div className="flex items-start justify-between gap-5">
        <div className="min-w-0 space-y-3">
          <p className="text-sm font-medium text-on-hero/85">
            {categoryName && `${categoryName} · `}
            {position}
          </p>
          <h2 className="text-xl font-bold leading-snug sm:text-2xl">
            {headline()}
          </h2>
          {currentDay && currentOpen && (
            <p className="text-sm text-on-hero/85">
              {t("tomorrowLength", { minutes: currentDay.minutes })}
            </p>
          )}
        </div>
        <PlanRing
          done={doneCount}
          total={days.length}
          label={t("daysDone", { done: doneCount, total: days.length })}
        />
      </div>

      {streak > 0 && (
        <div className="mt-3">
          <PlanStreakChip count={streak} tone="light" />
        </div>
      )}
      {countdown && <p className="mt-4 text-sm text-on-hero/85">{countdown}</p>}
      {renderAction()}
    </section>
  );
}
