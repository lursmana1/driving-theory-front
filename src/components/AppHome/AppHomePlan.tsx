"use client";

import { useTranslations } from "next-intl";
import { LineIcon } from "@/components/Icon/LineIcon";
import { PlanRoad } from "@/components/StudyPlan/PlanRoad";
import { Link } from "@/i18n/navigation";
import { APP_PLAN_HREF } from "@/utills/helpers/appMode";
import { usePlanToday } from "@/utills/helpers/hooks/usePlanToday";
import { planTodayRow, type PlanTodayRow } from "@/utills/helpers/planTodayRow";

const BOARD_TONE = {
  todo: "bg-hero",
  done: "bg-hero-done",
} satisfies Record<PlanTodayRow["tone"], string>;

type AppHomePlanProps = {
  /** What the study plan is, for someone without one (and until theirs has loaded). */
  title: string;
  text: string;
};

/** The one next thing to do, across the top of the app's first screen: today's day of the plan, or the plan itself. */
export function AppHomePlan({ title, text }: AppHomePlanProps) {
  const t = useTranslations("Notifications");
  const today = usePlanToday();
  // The app never greets anyone with "you are behind": it opens the day that waits. The bell and the plan page say it.
  const row = planTodayRow(today && { ...today, behind: 0 }, t);

  return (
    <Link
      // The app's plan opens on the day that waits by itself.
      href={APP_PLAN_HREF}
      className={`block text-on-hero transition duration-100 active:brightness-90 ${BOARD_TONE[row?.tone ?? "todo"]}`}
    >
      {/* min-h: the area keeps its height when the learner's own day replaces the general text. */}
      <div className="section flex min-h-40 flex-col justify-center gap-4 py-4">
        <div className="flex items-center gap-4">
          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-bold">{row?.title ?? title}</h2>
            <p className="mt-1 text-sm">{row?.body ?? text}</p>
          </div>
          <LineIcon name="arrowRight" className="h-7 w-7" />
        </div>
        {row && today && (
          <PlanRoad
            done={today.daysDone}
            total={today.dayCount}
            tone="board"
            label={row.title}
          />
        )}
      </div>
    </Link>
  );
}
