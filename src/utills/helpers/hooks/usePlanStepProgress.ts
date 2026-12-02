"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  clearStepResume,
  readStepResume,
  saveStepResume,
} from "@/utills/helpers/planStepResume";
import { trackPlanEvent } from "@/utills/helpers/planAnalytics";

/** What `plan_step_left` reports about the step (1-based, anonymous). */
export type PlanStepTracking = {
  day: number;
  step: number;
  days: number;
  /** Guest or account, as in the other plan events. */
  mode: string;
  runner: "lesson" | "quiz";
};

/**
 * Position + answers of an open plan step, kept in this browser
 * (`planStepResume.ts`) so the step resumes where the user stopped.
 * Leaving a step before its end sends one `plan_step_left` event with the
 * item reached (`at` of `of`), so the drop-off point inside a step is visible.
 * Call `finished()` before the step closes as done.
 */
export function usePlanStepProgress(
  resumeKey: string | undefined,
  length: number,
  tracking?: PlanStepTracking,
) {
  // The runners mount only in the browser (the day loads on the client).
  const [initial] = useState(() =>
    resumeKey && typeof window !== "undefined"
      ? readStepResume(resumeKey, length)
      : null,
  );
  const [position, setPosition] = useState(initial?.pos ?? 0);
  const [answers, setAnswers] = useState<Record<string, string>>(
    initial?.answers ?? {},
  );
  const [resumedAt, setResumedAt] = useState<number | null>(
    initial && initial.pos > 0 ? initial.pos : null,
  );
  const done = useRef(false);

  useEffect(() => {
    if (!resumeKey || done.current) return;
    if (position === 0 && Object.keys(answers).length === 0) {
      clearStepResume(resumeKey);
    } else {
      saveStepResume(resumeKey, { pos: position, answers });
    }
  }, [resumeKey, position, answers]);

  // Leave event: on unmount (Back, another step) or when the page goes away
  // (tab closed, reload); once per visit of the page.
  const latest = useRef({ position, answered: 0 });
  const trackingRef = useRef(tracking);
  useEffect(() => {
    latest.current = { position, answered: Object.keys(answers).length };
    trackingRef.current = tracking;
  });
  const resumed = initial != null;
  useEffect(() => {
    let sent = false;
    const report = () => {
      const info = trackingRef.current;
      if (sent || done.current || !info || length === 0) return;
      sent = true;
      trackPlanEvent("plan_step_left", {
        ...info,
        at: latest.current.position + 1,
        of: length,
        answered: latest.current.answered,
        resumed,
      });
    };
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) sent = false;
    };
    window.addEventListener("pagehide", report);
    window.addEventListener("pageshow", onShow);
    return () => {
      window.removeEventListener("pagehide", report);
      window.removeEventListener("pageshow", onShow);
      report();
    };
  }, [length, resumed]);

  const finished = useCallback(() => {
    done.current = true;
    if (resumeKey) clearStepResume(resumeKey);
  }, [resumeKey]);

  const restart = useCallback(() => {
    setPosition(0);
    setAnswers({});
    setResumedAt(null);
  }, []);

  return {
    position,
    setPosition,
    answers,
    setAnswers,
    /** The item the step resumed at, while the user is still on it. */
    resumedAt: resumedAt === position ? resumedAt : null,
    restart,
    finished,
  };
}
