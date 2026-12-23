"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { PlanDay, SavedStudyPlan } from "@/lib/types/studyPlan";
import {
  dayStatus,
  isDayDone,
  opensByCatchUp,
} from "@/utills/helpers/studyPlanProgress";
import { planStreak } from "@/utills/helpers/planStreak";
import { outlinePillBase } from "@/layoutComponents/Header/headerStyles";
import { LineIcon } from "@/components/Icon/LineIcon";
import { AdSlot } from "@/components/AdSlot/AdSlot";
import { boardButtonClass, PlanBoard } from "./PlanBoard";
import { PlanMoreLink } from "./PlanMoreLink";
import { PlanNextDay } from "./PlanNextDay";
import { PlanRoad } from "./PlanRoad";
import { PlanStreakChip } from "./PlanStreakChip";
import { PlanTopicList } from "./PlanTopicList";

type PlanDayDoneProps = {
  plan: SavedStudyPlan;
  days: PlanDay[];
  /** The finished day. */
  day: PlanDay;
  /** Study day `YYYY-MM-DD`. */
  today: string;
  /** The day's mistakes not fixed yet. */
  mistakesCount: number;
  /** The day's optional extra round, while it is not done. */
  extra: { count: number; onStart: () => void } | null;
  /** Signed in: mistakes due in the trainer. It counts this day's too, so it is offered once those are fixed. */
  trainerDue: number;
  /** The day's steps, right under its board. */
  children: ReactNode;
};

/** A finished day: the green board with what was learned and its steps, then tomorrow, then whatever is optional. */
export function PlanDayDone({
  plan,
  days,
  day,
  today,
  mistakesCount,
  extra,
  trainerDue,
  children,
}: PlanDayDoneProps) {
  const t = useTranslations("StudyPlan");
  const { index } = day;
  const test = plan.tests[String(index)];
  const doneCount = days.filter((d) => isDayDone(plan, d)).length;
  const nextDay: PlanDay | undefined = days[index + 1];
  const nextStatus = nextDay && dayStatus(plan, days, index + 1, today);

  const showTrainer = trainerDue > 0 && mistakesCount === 0;

  /** The one thing to do from here: the next day if it is open, else this day's own mistakes. */
  const renderAction = () => {
    const className = `text-hero-done ${boardButtonClass}`;
    if (nextStatus === "open") {
      return (
        <Link href={`/plan/day/${index + 1}`} className={className}>
          {t("openNextDay")}
          <LineIcon name="arrowRight" className="h-5 w-5" />
        </Link>
      );
    }
    if (mistakesCount === 0) return null;
    return (
      <PlanMoreLink
        categoryId={plan.categoryId}
        mistakes={{ dayIndex: index, count: mistakesCount }}
        className={className}
      />
    );
  };

  return (
    <>
      <PlanBoard
        tone="done"
        title={
          <h1 className="text-2xl font-bold leading-snug sm:text-title">
            {t("dayFinishedTitle", { n: index + 1 })}
          </h1>
        }
        note={test && `${t("stepTest")}: ${test.correct} / ${test.total}`}
        action={renderAction()}
        footer={
          <>
            <PlanRoad
              done={doneCount}
              total={days.length}
              tone="board"
              label={t("daysDone", { done: doneCount, total: days.length })}
            />
            <PlanStreakChip count={planStreak(plan, today)} />
            {opensByCatchUp(plan, days, index + 1, today) && (
              <p className="text-sm">{t("catchUpNextDay")}</p>
            )}
          </>
        }
      >
        {day.kind === "learn" && (
          <p className="mb-2 text-sm">{t("learnedToday")}</p>
        )}
        <PlanTopicList day={day} />
      </PlanBoard>

      {children}

      {nextStatus === "locked" && <PlanNextDay nextDay={nextDay} />}

      {(extra || showTrainer) && (
        <ul className="divide-y divide-line border-y border-line">
          {extra && (
            <OptionalRow text={t("extraNudge", { count: extra.count })}>
              <button
                type="button"
                onClick={extra.onStart}
                className={`h-11 shrink-0 px-5 text-sm ${outlinePillBase}`}
              >
                {t("stepStart")}
              </button>
            </OptionalRow>
          )}
          {/* Older mistakes live in the trainer: suggested here, never a step of the day. */}
          {showTrainer && (
            <OptionalRow text={t("trainerNudge", { count: trainerDue })}>
              <Link
                href={`/practice?category=${plan.categoryId}`}
                className={`h-11 shrink-0 px-5 text-sm ${outlinePillBase}`}
              >
                {t("reviewOpen")}
              </Link>
            </OptionalRow>
          )}
        </ul>
      )}
      <AdSlot slot="plan" />
    </>
  );
}

/** Something more to do today, said in one line with its button. */
function OptionalRow({
  text,
  children,
}: {
  text: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center">
      <p className="flex-1 text-sm text-fg-muted">{text}</p>
      {children}
    </li>
  );
}
