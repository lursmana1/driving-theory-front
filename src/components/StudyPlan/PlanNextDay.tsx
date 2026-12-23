"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { PlanDay } from "@/lib/types/studyPlan";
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

const TONE = {
  light: {
    text: "text-on-hero/85",
    button:
      "inline-flex items-center justify-center rounded-control bg-on-hero/15 font-semibold transition hover:bg-on-hero/25",
  },
  plain: { text: "text-fg-muted", button: outlinePillBase },
} as const;

/** Done for today: what tomorrow brings, and one optional thing for whoever wants more (open mistakes, else a mock exam). */
export function PlanNextDay({
  nextDay,
  categoryId,
  mistakes,
  tone = "plain",
}: PlanNextDayProps) {
  const t = useTranslations("StudyPlan");
  const topicsOf = useDayTopics();
  const { text, button } = TONE[tone];

  const topics = nextDay?.kind === "review" ? [t("reviewDay")] : [];
  if (nextDay?.kind === "learn") topics.push(...topicsOf(nextDay));
  const more =
    mistakes && mistakes.count > 0
      ? {
          href: `/plan/day/${mistakes.dayIndex}?step=mistakes`,
          icon: "repeat" as const,
          label: t("meanwhileMistakes", { count: mistakes.count }),
        }
      : {
          href: `/exam?category=${categoryId}`,
          icon: "timer" as const,
          label: t("meanwhileExam"),
        };

  return (
    <div className="space-y-3">
      {nextDay && (
        <p className={`text-sm leading-relaxed ${text}`}>
          <span className="font-semibold">{t("tomorrow")}: </span>
          {topics.join(" · ")}
          {" · "}
          {t("tomorrowLength", { minutes: nextDay.minutes })}
        </p>
      )}
      <Link
        href={more.href}
        className={`h-11 w-full gap-2 px-4 text-sm sm:w-auto ${button}`}
      >
        <LineIcon name={more.icon} className="h-4 w-4" />
        {more.label}
      </Link>
    </div>
  );
}
