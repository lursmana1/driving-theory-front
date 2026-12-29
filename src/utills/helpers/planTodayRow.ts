import type { useTranslations } from "next-intl";
import type { PlanToday } from "./studyPlanProgress";

export type PlanTodayRow = {
  /** `done`: today's day is finished, nothing to do. */
  tone: "todo" | "done";
  title: string;
  body: string;
  cta: string;
  href: string;
};

/** The study plan in one row (guests too): today's day, behind, or done for today. Null without an unfinished plan. */
export function planTodayRow(
  plan: PlanToday | null,
  t: ReturnType<typeof useTranslations<"Notifications">>,
): PlanTodayRow | null {
  if (!plan || plan.dayIndex == null) return null;
  const n = plan.dayIndex + 1;
  if (plan.status === "doneToday") {
    return {
      tone: "done",
      title: t("planDoneTitle"),
      body: t("planDoneBody", { n }),
      cta: t("planCta"),
      href: "/plan",
    };
  }
  if (plan.behind > 0) {
    return {
      tone: "todo",
      title: t("planBehindTitle", { count: plan.behind }),
      body: t("planBehindBody"),
      cta: t("planCta"),
      href: "/plan",
    };
  }
  return {
    tone: "todo",
    title: t("planTodayTitle", { n, total: plan.dayCount }),
    body:
      plan.stepsTotal > 0
        ? t("planTodayBody", { done: plan.stepsDone, total: plan.stepsTotal })
        : t("planReviewBody"),
    cta: plan.stepsDone > 0 ? t("planContinue") : t("planStart"),
    href: `/plan/day/${plan.dayIndex}`,
  };
}
