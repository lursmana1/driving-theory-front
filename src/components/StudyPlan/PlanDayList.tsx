"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { PlanDay } from "@/lib/types/studyPlan";
import type { DayStatus } from "@/utills/helpers/studyPlanProgress";
import { planDayGroups } from "@/utills/helpers/planDayGroups";
import { LineIcon } from "@/components/Icon/LineIcon";
import { PlanFold, PlanFoldCard } from "./PlanFold";
import { useDayTopics, usePlanDateFormat } from "./planLabels";

type PlanDayListProps = {
  days: PlanDay[];
  /** Real dates per day (from the saved start day); falls back to `day.date`. */
  dateOf?: (day: PlanDay) => string;
  /** Without it the list is a read-only preview. */
  statusOf?: (day: PlanDay) => DayStatus;
  currentIndex?: number | null;
  /** Whether the day's extra round is done (`null`: the day has none). */
  extraDoneOf?: (day: PlanDay) => boolean | null;
};

function nodeClass(status: DayStatus | undefined, current: boolean): string {
  if (status === "done") return "bg-success text-on-accent";
  if (current) return "bg-accent text-on-accent shadow-glow";
  if (status === "locked") return "border border-line bg-surface text-fg-faint";
  return "border border-line-strong bg-surface text-fg";
}

/**
 * The plan as a timeline: one node per day on a vertical line. Done days are
 * green, today is accent, locked days are muted. Only the next days are
 * unfolded (`planDayGroups`), so today is the first row at any point of the plan.
 */
export function PlanDayList({
  days,
  dateOf,
  statusOf,
  currentIndex,
  extraDoneOf,
}: PlanDayListProps) {
  const t = useTranslations("StudyPlan");
  const formatDay = usePlanDateFormat();
  const topicsOf = useDayTopics();

  const { finished, next, later } = planDayGroups(
    days,
    (day) => statusOf?.(day) === "done",
  );

  const renderDays = (group: PlanDay[]) => (
    <ol className="relative">
      {group.map((day, i) => {
        const status = statusOf?.(day);
        const current = currentIndex === day.index;
        const clickable = !!status && status !== "locked";
        const topics = topicsOf(day);
        const last = i === group.length - 1;
        const extra = day.steps.find((s) => s.kind === "extra");
        const extraDone = extraDoneOf?.(day) ?? null;
        const row = (
          <div
            className={`group flex gap-3 px-4 py-2 transition-colors ${
              clickable ? "hover:bg-surface-muted" : ""
            } ${current ? "bg-accent-soft" : ""}`}
          >
            <div className="relative flex w-10 shrink-0 justify-center">
              {!last && (
                <span
                  className={`absolute top-10 -bottom-4 w-0.5 ${
                    status === "done" ? "bg-success" : "bg-line"
                  }`}
                  aria-hidden
                />
              )}
              <span
                className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${nodeClass(status, current)}`}
                aria-hidden
              >
                {status === "done" ? (
                  <LineIcon name="check" className="h-5 w-5" strokeWidth={3} />
                ) : status === "locked" ? (
                  <LineIcon name="lock" className="h-4 w-4" />
                ) : day.kind === "review" ? (
                  <LineIcon name="flag" className="h-4 w-4" />
                ) : (
                  day.index + 1
                )}
              </span>
            </div>
            <div className="min-w-0 flex-1 py-0.5">
              <div className="flex items-baseline justify-between gap-3">
                <p
                  className={`text-sm font-semibold ${
                    status === "locked" ? "text-fg-subtle" : "text-fg"
                  }`}
                >
                  {t("dayLabel", { n: day.index + 1 })}
                  {status === "locked" && (
                    <span className="sr-only"> ({t("statusLocked")})</span>
                  )}
                  <span className="ml-2 text-xs font-normal text-fg-subtle">
                    {formatDay(dateOf ? dateOf(day) : day.date)}
                  </span>
                </p>
                {current && (
                  <span className="shrink-0 text-xs font-semibold text-accent">
                    {t("statusToday")}
                  </span>
                )}
                {/* The green tick says it; screen readers need the word. */}
                {status === "done" && (
                  <span className="sr-only">{t("statusDone")}</span>
                )}
              </div>
              {day.kind === "review" ? (
                <p className="mt-1 text-xs text-fg-muted">{t("reviewDay")}</p>
              ) : (
                <>
                  {/* Phones: plain text, one line per day; today's topics in full. */}
                  <p
                    className={`mt-1 text-xs text-fg-muted sm:hidden ${current ? "leading-relaxed" : "truncate"}`}
                  >
                    {topics.join(" · ")}
                    {" · "}
                    {t("stepQuestions", { count: day.newQuestions })}
                    {extra &&
                      ` · ${t("extraChip", { count: extra.questionCount })}`}
                    {extraDone && " ✓"}
                  </p>
                  <div className="mt-1.5 hidden flex-wrap gap-1 sm:flex">
                    {topics.map((topic) => (
                      <span
                        key={topic}
                        className={`rounded-xs px-2 py-0.5 text-2xs text-fg-muted ${current ? "bg-surface" : "bg-surface-sunken"}`}
                      >
                        {topic}
                      </span>
                    ))}
                    <span className="px-1 py-0.5 text-2xs text-fg-subtle">
                      {t("stepQuestions", { count: day.newQuestions })}
                    </span>
                    {extra && (
                      <span
                        className={`inline-flex items-center gap-0.5 rounded-xs px-2 py-0.5 text-2xs ${
                          extraDone
                            ? "bg-success-soft text-success-strong"
                            : "border border-dashed border-line text-fg-subtle"
                        }`}
                      >
                        {extraDone && (
                          <LineIcon
                            name="check"
                            className="h-3 w-3"
                            strokeWidth={3}
                          />
                        )}
                        {t("extraChip", { count: extra.questionCount })}
                      </span>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        );
        return (
          <li
            key={day.index}
            className="pb-2"
            aria-current={current ? "date" : undefined}
          >
            {clickable ? (
              <Link href={`/plan/day/${day.index}`} className="block">
                {row}
              </Link>
            ) : (
              row
            )}
          </li>
        );
      })}
    </ol>
  );

  const renderFold = (title: string, group: PlanDay[]) => (
    <PlanFold title={title} count={String(group.length)}>
      {renderDays(group)}
    </PlanFold>
  );

  return (
    <PlanFoldCard>
      {finished.length > 0 && renderFold(t("finishedDays"), finished)}
      {next.length > 0 && renderDays(next)}
      {later.length > 0 && renderFold(t("laterDays"), later)}
    </PlanFoldCard>
  );
}
