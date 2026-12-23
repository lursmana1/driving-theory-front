import { useTranslations } from "next-intl";
import type { PlanDay } from "@/lib/types/studyPlan";
import { PlanTopicList } from "./PlanTopicList";

/** What the day that opens tomorrow brings. Only information: nothing to press until then. */
export function PlanNextDay({ nextDay }: { nextDay: PlanDay }) {
  const t = useTranslations("StudyPlan");
  return (
    <section
      className="space-y-4 rounded-card border border-line bg-surface p-4 sm:p-6"
      aria-labelledby="plan-tomorrow"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 id="plan-tomorrow" className="text-lg font-bold text-fg">
          {t("dayLabel", { n: nextDay.index + 1 })}
        </h2>
        <p className="text-sm text-fg-subtle">
          {t("tomorrow")} · {t("tomorrowLength", { minutes: nextDay.minutes })}
        </p>
      </div>
      <PlanTopicList day={nextDay} />
    </section>
  );
}
