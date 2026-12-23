"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { PlanDay } from "@/lib/types/studyPlan";
import { PLAN_COUNTDOWN_TICK_MS } from "@/CONSTS/studyPlan";
import {
  msToNextStudyDay,
  studyDayOf,
} from "@/utills/helpers/studyPlanProgress";
import { addPlanDays } from "@/utills/helpers/studyDays";
import {
  downloadTextFile,
  planDayReminderIcs,
} from "@/utills/helpers/planCalendar";
import { trackPlanEvent } from "@/utills/helpers/planAnalytics";
import { outlinePillBase } from "@/layoutComponents/Header/headerStyles";
import { LineIcon } from "@/components/Icon/LineIcon";
import { useDayTopics } from "./planLabels";

type PlanNextDayProps = {
  /** The day that opens next; null when the plan is over. */
  nextDay: PlanDay | null;
  categoryId: number;
  /** The finished day whose open mistakes the "fix" button opens. */
  mistakes?: { dayIndex: number; count: number };
  /** "light" sits on the plan hero, "plain" on a normal card. */
  tone?: "light" | "plain";
};

function formatLeft(ms: number): string {
  const minutes = Math.max(0, Math.ceil(ms / 60_000));
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
}

/**
 * "Done for today" block: countdown to the next day (hh:mm), tomorrow's
 * topics, and what to do meanwhile (that day's mistakes, a full mock).
 */
export function PlanNextDay({
  nextDay,
  categoryId,
  mistakes,
  tone = "plain",
}: PlanNextDayProps) {
  const t = useTranslations("StudyPlan");
  const topicsOf = useDayTopics();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), PLAN_COUNTDOWN_TICK_MS);
    return () => clearInterval(timer);
  }, []);

  const addToCalendar = () => {
    if (!nextDay) return;
    const n = nextDay.index + 1;
    trackPlanEvent("plan_calendar", { day: n });
    downloadTextFile(
      `prava-day-${n}.ics`,
      planDayReminderIcs({
        studyDay: addPlanDays(studyDayOf(), 1),
        title: t("calendarEventTitle", { n }),
        description: t("calendarEventBody", {
          n,
          topics: topics.join(", "),
          minutes: nextDay.minutes,
        }),
        url: `${window.location.origin}/plan/day/${nextDay.index}`,
        minutes: nextDay.minutes,
      }),
      "text/calendar",
    );
  };

  const light = tone === "light";
  const muted = light ? "text-on-hero/80" : "text-fg-subtle";
  const topics = nextDay
    ? nextDay.kind === "review"
      ? [t("reviewDay")]
      : topicsOf(nextDay)
    : [];
  const pill = light
    ? "inline-flex h-11 items-center justify-center gap-2 rounded-control bg-on-hero/15 px-4 text-sm font-semibold transition hover:bg-on-hero/25"
    : `h-11 gap-2 px-4 ${outlinePillBase}`;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-end gap-x-4 gap-y-1">
        <div>
          <p
            className={`text-2xs font-semibold uppercase tracking-wider ${muted}`}
          >
            {t("nextDayIn")}
          </p>
          <p className="font-mono text-3xl font-bold tabular-nums">
            {formatLeft(msToNextStudyDay(now))}
          </p>
        </div>
        {topics.length > 0 && (
          <p className={`pb-1 text-sm ${muted}`}>
            {t("tomorrow")}: {topics.join(" · ")} ·{" "}
            {t("tomorrowLength", { minutes: nextDay?.minutes ?? 0 })}
          </p>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {mistakes && mistakes.count > 0 && (
          <Link
            href={`/plan/day/${mistakes.dayIndex}?step=mistakes`}
            className={pill}
          >
            <LineIcon name="repeat" className="h-4 w-4" />
            {t("meanwhileMistakes", { count: mistakes.count })}
          </Link>
        )}
        <Link href={`/exam?category=${categoryId}`} className={pill}>
          <LineIcon name="timer" className="h-4 w-4" />
          {t("meanwhileExam")}
        </Link>
        {nextDay && (
          <button type="button" onClick={addToCalendar} className={pill}>
            <LineIcon name="calendar" className="h-4 w-4" />
            {t("addToCalendar")}
          </button>
        )}
      </div>
    </div>
  );
}
