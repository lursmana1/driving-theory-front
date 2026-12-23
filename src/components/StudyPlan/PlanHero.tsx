"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { getCategoryById } from "@/CONSTS/categories";
import { PLAN_HERO_TOPICS } from "@/CONSTS/studyPlan";
import type { PlanDay, SavedStudyPlan } from "@/lib/types/studyPlan";
import { dayMistakes } from "@/utills/helpers/studyPlanProgress";
import { planStreak } from "@/utills/helpers/planStreak";
import { LineIcon } from "@/components/Icon/LineIcon";
import { PlanNextDay } from "./PlanNextDay";
import { PlanProgressBar } from "./PlanPrimitives";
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
  /** Tickets the plan has shown so far, out of `total`. */
  seen: number;
  total: number;
  /** Behind the plan's dates: the notice below says where it stands, so no pace here. */
  isBehind: boolean;
};

const buttonClass =
  "h-12 w-full items-center justify-center gap-2 rounded-control bg-surface px-4 text-base font-semibold text-fg shadow-card transition hover:bg-surface-muted sm:w-auto sm:px-7";

/** Top of the plan home: where the learner is, how much is covered, and the one next thing to do. */
export function PlanHero({
  plan,
  days,
  currentDay,
  currentOpen,
  today,
  doneCount,
  seen,
  total,
  isBehind,
}: PlanHeroProps) {
  const t = useTranslations("StudyPlan");
  const locale = useLocale();
  const topicsOf = useDayTopics();

  const categoryName = getCategoryById(plan.categoryId)?.name;
  const position = currentDay
    ? t("dayOfTotal", { n: currentDay.index + 1, total: days.length })
    : t("statusDone");
  const topics = currentDay ? topicsOf(currentDay) : [];
  const showTopics = currentOpen && currentDay?.kind === "learn";
  const streak = planStreak(plan, today);

  const remaining = Math.max(0, total - seen);
  // Learn days from today on: the pace that still covers everything.
  const learnDaysLeft = currentDay
    ? days.filter((d) => d.kind === "learn" && d.index >= currentDay.index)
        .length
    : 0;
  const pace = learnDaysLeft > 0 ? Math.ceil(remaining / learnDaysLeft) : 0;
  const pastHalf = total > 0 && seen / total >= 0.5;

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
    <section className="relative overflow-hidden rounded-panel bg-linear-to-br from-hero to-hero-strong p-5 text-on-hero shadow-raised sm:p-7">
      <div className="flex items-start justify-between gap-5">
        <div className="min-w-0 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-on-hero/75">
            {categoryName && `${categoryName} · `}
            {position}
          </p>
          <h2 className="text-xl font-bold leading-snug sm:text-2xl">
            {headline()}
          </h2>
          {showTopics && (
            // Phones: today's row just below lists the same topics.
            <ul
              className="hidden flex-wrap gap-1.5 sm:flex"
              aria-label={t("todayTopics")}
            >
              {topics.slice(0, PLAN_HERO_TOPICS).map((topic) => (
                <li
                  key={topic}
                  className="rounded-xs bg-on-hero/15 px-2.5 py-1 text-xs font-medium"
                >
                  {topic}
                </li>
              ))}
              {topics.length > PLAN_HERO_TOPICS && (
                <li className="rounded-xs bg-on-hero/15 px-2.5 py-1 text-xs font-medium">
                  +{topics.length - PLAN_HERO_TOPICS}
                </li>
              )}
              {currentDay.newQuestions > 0 && (
                <li className="px-1 py-1 text-xs text-on-hero/80">
                  {t("stepQuestions", { count: currentDay.newQuestions })}
                </li>
              )}
            </ul>
          )}
        </div>
        <PlanRing
          done={doneCount}
          total={days.length}
          label={t("daysDone", { done: doneCount, total: days.length })}
        />
      </div>

      <div className="mt-4">
        <PlanStreakChip count={streak} tone="light" />
      </div>

      {/*
       * Ticket coverage: what the plan has shown so far; the extra rounds fill
       * the rest. Before the half-way point the done count leads, after it the
       * remaining count (small-area rule), and a pace line keeps it attainable.
       */}
      <div className="mt-5 space-y-1.5">
        <div className="flex items-baseline justify-between gap-3 text-sm">
          <span className="font-semibold">{t("coverageLabel")}</span>
          <span className="text-right tabular-nums text-on-hero/85">
            {pastHalf
              ? t("coverageRemaining", { count: remaining })
              : t("coverageOf", { seen, total })}
          </span>
        </div>
        <PlanProgressBar
          value={seen}
          max={total}
          tone="light"
          className="h-2"
          label={t("coverageOf", { seen, total })}
        />
        {remaining > 0 && (
          <p className="hidden text-xs text-on-hero/80 sm:block">
            {pace > 0 && !isBehind && `${t("coveragePace", { count: pace })} `}
            {t("coverageHint")}
          </p>
        )}
      </div>

      {countdown && <p className="mt-4 text-sm text-on-hero/85">{countdown}</p>}
      {renderAction()}
    </section>
  );
}
