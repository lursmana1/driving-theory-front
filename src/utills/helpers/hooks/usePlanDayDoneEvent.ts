import { useEffect, useRef } from "react";
import { trackPlanEvent } from "@/utills/helpers/planAnalytics";

/**
 * Anonymous funnel event `plan_day_done`, once per day turning done while its
 * page is open. `done` is null until the plan and the day are loaded. Going to
 * another day that is already done is not finishing it.
 */
export function usePlanDayDoneEvent(
  done: boolean | null,
  day: number,
  days: number,
  mode: "guest" | "account",
) {
  const last = useRef<{ day: number; done: boolean } | null>(null);
  useEffect(() => {
    if (done == null) return;
    if (last.current?.day === day && !last.current.done && done) {
      trackPlanEvent("plan_day_done", { day, days, mode });
    }
    last.current = { day, done };
  }, [done, day, days, mode]);
}
