import { useTranslations } from "next-intl";
import { PlanStreakChip } from "@/components/StudyPlan/PlanStreakChip";
import type { PlanDayState, PlanDayView } from "@/utills/helpers/planDayView";
import { lastOpenMistakes } from "@/utills/helpers/planAdvice";
import { planStreak } from "@/utills/helpers/planStreak";
import { AppPlanStrip } from "./AppPlanStrip";

const TONE = {
  open: "bg-hero",
  locked: "bg-hero",
  done: "bg-hero-done",
  planDone: "bg-hero-done",
} satisfies Record<PlanDayState, string>;

type AppPlanBoardProps = {
  view: PlanDayView;
  state: PlanDayState;
  /** Back after missed days: a welcome instead of the day's number. */
  isBack: boolean;
  onDay: (index: number) => void;
};

/** Across the top: every day of the plan to slide through, then the day on the screen in words. */
export function AppPlanBoard({
  view,
  state,
  isBack,
  onDay,
}: AppPlanBoardProps) {
  const t = useTranslations("StudyPlan");
  const tApp = useTranslations("AppPlan");
  const { plan, days, index, today } = view;
  const n = index + 1;
  const test = plan.tests[String(index)];
  const streak = planStreak(plan, today);

  const words = (): { title: string; note: string | null } => {
    if (isBack) {
      const warmUp = lastOpenMistakes(plan, index);
      return {
        title: t("backTitle"),
        note: t(warmUp ? "backWarmUp" : "backContinue", { n }),
      };
    }
    switch (state) {
      case "planDone":
        return { title: t("planFinished"), note: t("planFinishedBody") };
      case "done":
        return {
          title: t("dayFinishedTitle", { n }),
          note: test
            ? `${t("stepTest")}: ${test.correct} / ${test.total}`
            : null,
        };
      default:
        return {
          title: t("dayLabel", { n }),
          note: t("tomorrowLength", { minutes: days[index].minutes }),
        };
    }
  };
  const { title, note } = words();

  return (
    <div className={`shrink-0 pt-3 pb-4 text-on-hero ${TONE[state]}`}>
      <AppPlanStrip
        view={view}
        isGreen={TONE[state] === "bg-hero-done"}
        onDay={onDay}
      />
      <div className="mt-3 px-4">
        <h2 className="text-title leading-tight font-bold">{title}</h2>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm tabular-nums">
          {note && <p>{note}</p>}
          {!isBack && (
            <PlanStreakChip
              count={streak}
              label={tApp("streak", { count: streak })}
            />
          )}
        </div>
      </div>
    </div>
  );
}
