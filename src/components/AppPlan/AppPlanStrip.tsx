import { useTranslations } from "next-intl";
import { useCenterCurrentItem } from "@/utills/helpers/hooks/useCenterCurrentItem";
import type { PlanDayView } from "@/utills/helpers/planDayView";
import { dayStatus, type DayStatus } from "@/utills/helpers/studyPlanProgress";
import { AppPlanDayTile } from "./AppPlanDayTile";

type AppPlanStripProps = {
  view: PlanDayView;
  /** A finished day has a green board, where green tiles would not be seen. */
  isGreen: boolean;
  onDay: (index: number) => void;
};

const TILE_ON_BLUE = {
  done: "bg-success text-on-accent",
  open: "bg-on-hero text-hero",
  locked: "bg-on-hero/15 text-on-hero",
} satisfies Record<DayStatus, string>;

const TILE_ON_GREEN = {
  done: "bg-on-hero text-hero-done",
  open: "bg-on-hero/40 text-on-hero",
  locked: "bg-on-hero/15 text-on-hero",
} satisfies Record<DayStatus, string>;

/** Every day in one row that slides sideways, the one on the screen in the middle. */
export function AppPlanStrip({ view, isGreen, onDay }: AppPlanStripProps) {
  const title = useTranslations("StudyPlan")("title");
  const { plan, days, index, today } = view;
  const stripRef = useCenterCurrentItem(index);
  const look = isGreen ? TILE_ON_GREEN : TILE_ON_BLUE;
  const ring = `ring-on-hero ${isGreen ? "ring-offset-hero-done" : "ring-offset-hero"}`;

  return (
    <nav
      ref={stripRef}
      aria-label={title}
      className="relative flex gap-2 overflow-x-auto overscroll-x-contain px-4 py-1 [scrollbar-width:none]"
    >
      {days.map((day) => {
        const status = dayStatus(plan, days, day.index, today);
        return (
          <AppPlanDayTile
            key={day.index}
            index={day.index}
            status={status}
            isShown={day.index === index}
            className={`w-11 shrink-0 ${ring} ${look[status]}`}
            onOpen={() => onDay(day.index)}
          />
        );
      })}
    </nav>
  );
}
