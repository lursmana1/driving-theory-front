"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { getCategoryById } from "@/CONSTS/categories";
import type { PlanDay, SavedStudyPlan } from "@/lib/types/studyPlan";
import { dayMistakes } from "@/utills/helpers/studyPlanProgress";
import { planStreak } from "@/utills/helpers/planStreak";
import { LineIcon } from "@/components/Icon/LineIcon";
import { boardButtonClass, PlanBoard } from "./PlanBoard";
import { PlanMoreLink } from "./PlanMoreLink";
import { PlanRoad } from "./PlanRoad";
import { PlanStreakChip } from "./PlanStreakChip";
import { PlanTopicList } from "./PlanTopicList";
import { daysBetween, formatPlanDayLong } from "./planDates";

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

const titleClass = "text-2xl font-bold leading-snug sm:text-title";

/** Top of the plan home: the board with today's day and the one next thing to do. */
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

  const daysToExam = plan.examDay ? daysBetween(today, plan.examDay) : null;
  const countdown =
    plan.examDay && daysToExam != null && daysToExam >= 0
      ? t("examCountdown", {
          days: daysToExam,
          date: formatPlanDayLong(plan.examDay, locale),
        })
      : null;

  const streak = planStreak(plan, today);
  const shared = {
    footer: (
      <>
        <PlanRoad
          done={doneCount}
          total={days.length}
          tone="board"
          label={t("daysDone", { done: doneCount, total: days.length })}
        />
        {(streak > 0 || countdown) && (
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-sm">
            <PlanStreakChip count={streak} />
            {countdown && <p>{countdown}</p>}
          </div>
        )}
      </>
    ),
  };

  if (!currentDay) {
    return (
      <PlanBoard
        {...shared}
        tone="done"
        title={<h2 className={titleClass}>{t("planFinished")}</h2>}
        note={t("planFinishedBody")}
        action={
          <Link
            href={`/exam?category=${plan.categoryId}`}
            className={`text-hero-done ${boardButtonClass}`}
          >
            {t("meanwhileExam")}
            <LineIcon name="arrowRight" className="h-5 w-5" />
          </Link>
        }
      />
    );
  }

  if (!currentOpen) {
    const finished = currentDay.index - 1;
    return (
      <PlanBoard
        {...shared}
        tone="done"
        title={
          <h2 className={titleClass}>
            {t("dayFinishedTitle", { n: finished + 1 })}
          </h2>
        }
        note={t("nextDayOpens", { n: currentDay.index + 1 })}
        action={
          <PlanMoreLink
            categoryId={plan.categoryId}
            mistakes={{
              dayIndex: finished,
              count: dayMistakes(plan, finished).length,
            }}
            className={`text-hero-done ${boardButtonClass}`}
          />
        }
      />
    );
  }

  return (
    <PlanBoard
      {...shared}
      tone="go"
      plate={getCategoryById(plan.categoryId)?.name}
      title={
        <h2 className="text-3xl font-bold tabular-nums sm:text-4xl">
          {t("dayLabel", { n: currentDay.index + 1 })}
          <span className="text-xl font-medium sm:text-2xl">
            {" "}
            / {days.length}
          </span>
        </h2>
      }
      note={t("tomorrowLength", { minutes: currentDay.minutes })}
      actionInBar
      action={
        <Link
          href={`/plan/day/${currentDay.index}`}
          className={`text-hero ${boardButtonClass}`}
        >
          {t("startDay", { n: currentDay.index + 1 })}
          <LineIcon name="arrowRight" className="h-5 w-5" />
        </Link>
      }
    >
      <PlanTopicList day={currentDay} />
    </PlanBoard>
  );
}
