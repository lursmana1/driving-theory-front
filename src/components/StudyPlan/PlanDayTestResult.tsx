"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import {
  examCtaPillBase,
  outlinePillBase,
} from "@/layoutComponents/Header/headerStyles";
import { PlanTopicSign } from "./PlanTopicSign";
import { useDayTestAdvice, type GradedDayTestProps } from "./useDayTestAdvice";

/** The graded day test and what to do next: the first button is the advised one, never more than three. */
export function PlanDayTestResult(props: GradedDayTestProps) {
  const { correct, total, allowed } = props;
  const t = useTranslations("StudyPlan");
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  const { mistakes, passed, advice, weakTopic, actions } =
    useDayTestAdvice(props);

  return (
    <div className="space-y-4 rounded-panel border border-line bg-surface p-5 text-center shadow-card sm:p-7">
      <h2 ref={headingRef} tabIndex={-1} className="space-y-2 outline-none">
        <span className="block text-5xl font-bold tabular-nums text-fg">
          {correct}
          <span className="text-2xl font-medium text-fg-subtle">
            {" "}
            / {total}
          </span>
        </span>
        <span
          className={`block text-base font-semibold ${passed ? "text-success-strong" : "text-danger"}`}
        >
          {passed ? t("testPassed") : t("testFailed")}
          {" · "}
          {t("testMistakesLine", { mistakes, allowed })}
        </span>
      </h2>
      {advice && <p className="text-sm text-fg-muted">{advice}</p>}
      {weakTopic && (
        <p className="flex items-center justify-center gap-3 border-y border-line py-3 text-left text-sm font-medium text-fg">
          <PlanTopicSign subjectId={weakTopic.subjectId} />
          {t("testWeakTopic", {
            topic: weakTopic.name,
            count: weakTopic.mistakes,
          })}
        </p>
      )}
      <div className="flex flex-col flex-wrap justify-center gap-2 pt-1 sm:flex-row">
        {actions.map(({ label, onClick }, i) => (
          <button
            key={label}
            type="button"
            onClick={onClick}
            className={`h-11 px-6 text-sm ${i === 0 ? examCtaPillBase : outlinePillBase}`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
