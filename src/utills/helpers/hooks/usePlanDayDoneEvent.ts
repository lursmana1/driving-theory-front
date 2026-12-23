import { useEffect, useRef } from "react";
import { trackPlanEvent } from "@/utills/helpers/planAnalytics";

/**
 * Anonymous funnel event `plan_day_done`, once per day turning done while its
 * page is open. `done` is null until the plan and the day are loaded.
 */
export function usePlanDayDoneEvent(
  done: boolean | null,
  day: number,
  days: number,
  mode: "guest" | "account",
) {
  const wasDone = useRef<boolean | null>(null);
  useEffect(() => {
    if (done == null) return;
    if (wasDone.current === false && done) {
      trackPlanEvent("plan_day_done", { day, days, mode });
    }
    wasDone.current = done;
  }, [done, day, days, mode]);
}
