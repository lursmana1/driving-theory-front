"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { PlanDay } from "@/lib/types/studyPlan";
import { daySubjects } from "@/utills/helpers/planTopics";
import { LineIcon } from "@/components/Icon/LineIcon";
import { useDayTopics } from "./planLabels";
import { PlanTopicSign } from "./PlanTopicSign";

/** Signs in a row before "+n". */
const ROW_SIGNS = 4;
/** Names next to them where the row is wide enough; the signs show the rest. */
const ROW_NAMES = 2;

/**
 * Finished, the one to study now, closed until its turn; `preview` = a day of
 * a plan not started yet (picker), where nothing is closed or done.
 */
export type PlanDayState = "done" | "today" | "locked" | "preview";

/** The number says which: the boards' green and blue on a small sign; a closed day has no sign yet. */
const MARKER_CLASS: Record<PlanDayState, string> = {
  done: "bg-hero-done text-on-hero",
  today: "bg-hero text-on-hero",
  locked: "text-fg-subtle",
  preview: "text-fg-subtle",
};

/** Screen-reader status at the end of the row; today is said in its visible label. */
const STATUS_KEY = {
  done: "statusDone",
  today: null,
  locked: "statusLocked",
  preview: null,
} as const satisfies Record<PlanDayState, string | null>;

type PlanRowProps = {
  /** The day's number, or an icon. */
  marker: ReactNode;
  children: ReactNode;
  /** Date or status at the end of the line. */
  end?: ReactNode;
};

/**
 * The line every row of the road is drawn with: marker, content, date.
 * A container, because the same row sits in the wide list and in the narrow column next to it.
 */
export function PlanRow({ marker, children, end }: PlanRowProps) {
  return (
    <div className="@container">
      <div className="flex min-h-14 items-center gap-3 px-4 py-2">
        <span className="flex w-8 shrink-0 items-center justify-center">
          {marker}
        </span>
        <div className="flex min-w-0 flex-1 items-center gap-4">{children}</div>
        {end && (
          <span className="min-w-20 shrink-0 text-right text-xs text-fg-subtle">
            {end}
          </span>
        )}
      </div>
    </div>
  );
}

type PlanDayRowProps = {
  day: PlanDay;
  /** Date, "today" or "tomorrow"; nothing when the planned date has already passed. */
  date: string | null;
  state: PlanDayState;
  /** Tickets of its optional round still waiting (short plans). */
  extraLeft?: number;
};

/**
 * One day of the plan: its topics as signs, in a wide row with their names.
 * Finished days and today are links; the others are plain text, there is nothing to press yet.
 */
export function PlanDayRow({
  day,
  date,
  state,
  extraLeft = 0,
}: PlanDayRowProps) {
  const t = useTranslations("StudyPlan");
  const names = useDayTopics()(day);
  const subjects = daySubjects(day);
  const hidden = subjects.length - ROW_SIGNS;
  const isToday = state === "today";
  const locked = state === "locked";
  const status = STATUS_KEY[state];

  const row = (
    <PlanRow
      marker={
        <>
          <span className="sr-only">{t("dayLabel", { n: day.index + 1 })}</span>
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-xs text-base font-bold tabular-nums ${MARKER_CLASS[state]}`}
            aria-hidden
          >
            {day.index + 1}
          </span>
        </>
      }
      end={
        <span
          className={`flex items-center justify-end gap-2 ${isToday ? "text-sm font-semibold text-accent" : ""}`}
        >
          {date}
          {state === "done" && (
            <LineIcon
              name="check"
              className="h-4 w-4 text-success"
              strokeWidth={3}
            />
          )}
          {isToday && <LineIcon name="arrowRight" className="h-4 w-4" />}
        </span>
      }
    >
      {day.kind === "review" ? (
        <p className="text-sm text-fg-muted">{t("reviewDay")}</p>
      ) : (
        <>
          <span className="sr-only">{names.join(", ")}</span>
          <p
            className={`hidden min-w-0 flex-1 text-sm leading-snug @lg:block ${locked ? "text-fg-subtle" : "text-fg-muted"}`}
            aria-hidden
          >
            {names.slice(0, ROW_NAMES).join(" · ")}
          </p>
          <span
            className="flex flex-wrap items-center gap-1.5 @lg:shrink-0"
            aria-hidden
          >
            {subjects.slice(0, ROW_SIGNS).map((id) => (
              <PlanTopicSign
                key={id}
                subjectId={id}
                size="row"
                faded={locked}
              />
            ))}
            {hidden > 0 && (
              <span className="text-xs text-fg-subtle">+{hidden}</span>
            )}
          </span>
        </>
      )}
      {extraLeft > 0 && (
        <span className="shrink-0 text-xs text-fg-subtle">
          {t("extraChip", { count: extraLeft })}
        </span>
      )}
      {status && <span className="sr-only">{` (${t(status)})`}</span>}
    </PlanRow>
  );

  if (state !== "done" && !isToday) return row;
  return (
    <Link
      href={`/plan/day/${day.index}`}
      className={`block transition-colors focus-visible:-outline-offset-2 ${isToday ? "bg-accent-soft" : "hover:bg-surface-muted"}`}
    >
      {row}
    </Link>
  );
}
