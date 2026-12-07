"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { examCtaPillBase } from "@/layoutComponents/Header/headerStyles";
import { LineIcon } from "@/components/Icon/LineIcon";

/** What was just finished: a lesson, the day's mistakes, or another step. */
export type FinishedKind = "learn" | "mistakes" | "step";

/** The flow screen's data, the same for any finished step of the day. */
export type PlanFlow = {
  requiredDone: number;
  requiredTotal: number;
  /** Name of the next step in the day flow; null when the flow is over. */
  nextLabel: string | null;
  onNext: () => void;
  onToDay: () => void;
};

type PlanStepNextProps = PlanFlow & { finished: FinishedKind };

const TITLE = {
  learn: "flowLearnedTitle",
  mistakes: "flowMistakesTitle",
  step: "flowStepTitle",
} as const satisfies Record<FinishedKind, string>;

const SPARK_COLORS = ["bg-accent", "bg-success", "bg-warning", "bg-danger"];
/** Sparks around the badge: angle and distance precomputed, no per-frame code. */
const SPARKS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * Math.PI * 2;
  const distance = i % 2 === 0 ? 64 : 48;
  return {
    x: Math.round(Math.cos(angle) * distance),
    y: Math.round(Math.sin(angle) * distance),
    color: SPARK_COLORS[i % SPARK_COLORS.length],
    delay: (i % 3) * 60,
  };
});

/**
 * Between two steps of a day: a short "well done" with the day's progress,
 * then one button straight into the next step (the day flow), so the user
 * does not go back to the day list after every lesson.
 */
export function PlanStepNext({
  finished,
  requiredDone,
  requiredTotal,
  nextLabel,
  onNext,
  onToDay,
}: PlanStepNextProps) {
  const t = useTranslations("StudyPlan");
  const primary = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    primary.current?.focus({ preventScroll: true });
  }, []);
  const percent =
    requiredTotal > 0 ? Math.round((requiredDone / requiredTotal) * 100) : 0;
  // The big button continues the flow; at its end it returns to the day.
  const primaryAction = nextLabel
    ? { label: t("flowNext", { name: nextLabel }), onClick: onNext }
    : { label: t("flowToDay"), onClick: onToDay };

  return (
    <section
      className="flex flex-col items-center gap-5 rounded-panel border border-success bg-success-soft px-5 py-8 text-center sm:px-8"
      aria-live="polite"
    >
      <div className="relative flex h-20 w-20 items-center justify-center">
        {SPARKS.map((s, i) => (
          <span
            key={i}
            className={`animate-plan-burst absolute h-2 w-2 rounded-full ${s.color}`}
            style={
              {
                "--burst-x": `${s.x}px`,
                "--burst-y": `${s.y}px`,
                animationDelay: `${s.delay}ms`,
              } as React.CSSProperties
            }
            aria-hidden
          />
        ))}
        <span
          className="animate-plan-pop relative flex h-20 w-20 items-center justify-center rounded-full bg-success text-on-accent shadow-raised"
          aria-hidden
        >
          <LineIcon name="check" className="h-9 w-9" strokeWidth={3} />
        </span>
      </div>
      <p className="text-xl font-bold text-fg">{t(TITLE[finished])}</p>
      <div className="w-full max-w-xs space-y-1.5">
        <div
          className="h-2 overflow-hidden rounded-full bg-surface"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={requiredTotal}
          aria-valuenow={requiredDone}
          aria-label={t("stepsDone", {
            done: requiredDone,
            total: requiredTotal,
          })}
        >
          <div
            className="h-full rounded-full bg-success transition-[width] duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="text-xs text-fg-muted">
          {t("stepsDone", { done: requiredDone, total: requiredTotal })}
        </p>
      </div>
      <div className="flex w-full flex-col items-center gap-3">
        <button
          ref={primary}
          type="button"
          onClick={primaryAction.onClick}
          className={`inline-flex min-h-12 w-full max-w-sm items-center justify-center gap-2 px-6 py-3 text-sm ${examCtaPillBase}`}
        >
          <span className="line-clamp-2 text-balance">
            {primaryAction.label}
          </span>
          <LineIcon name="arrowRight" className="h-4 w-4 shrink-0" />
        </button>
        {nextLabel && (
          <button
            type="button"
            onClick={onToDay}
            className="hit-area text-sm font-medium text-accent hover:underline"
          >
            {t("flowToDay")}
          </button>
        )}
      </div>
    </section>
  );
}
