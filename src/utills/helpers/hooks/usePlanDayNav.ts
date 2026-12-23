"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePlanStepParam, type PlanStepParam } from "./usePlanStepParam";

/**
 * Opening and closing a plan day's steps (`?step=` via `usePlanStepParam`),
 * with focus: an opened step starts at the top with its heading focused
 * (screen readers land on the runner); back on the list, the step's row is
 * scrolled into view and focused.
 */
export function usePlanDayNav() {
  const { active, open: openStep, close: closeStep } = usePlanStepParam();
  /** The step to bring back into view when the day list shows again. */
  const lastOpened = useRef<number | null>(null);
  /** Give it to the open step's heading. */
  const headingRef = useRef<HTMLHeadingElement>(null);

  const open = useCallback(
    (step: Exclude<PlanStepParam, null>) => {
      if (typeof step === "number") lastOpened.current = step;
      openStep(step);
    },
    [openStep],
  );
  /** `toTop`: after finishing a step the day's progress is the news. */
  const close = useCallback(
    (toTop = false) => {
      if (toTop) lastOpened.current = null;
      closeStep();
    },
    [closeStep],
  );

  useEffect(() => {
    if (active != null) {
      window.scrollTo({ top: 0 });
      headingRef.current?.focus({ preventScroll: true });
      return;
    }
    const step = lastOpened.current;
    lastOpened.current = null;
    const row =
      step == null
        ? null
        : document.querySelector<HTMLElement>(`[data-plan-step="${step}"]`);
    if (!row) {
      window.scrollTo({ top: 0 });
      return;
    }
    // A finished day keeps its steps folded: unfold them, or the row can't take the focus.
    row.closest("details")?.setAttribute("open", "");
    row.scrollIntoView({ block: "center" });
    row.querySelector<HTMLElement>("a, button")?.focus({ preventScroll: true });
  }, [active]);

  return { active, open, close, headingRef };
}
