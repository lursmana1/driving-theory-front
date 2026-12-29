import { useTranslations } from "next-intl";
import { AdSlot } from "@/components/AdSlot/AdSlot";
import { AppRow } from "@/components/AppParts/AppRow";
import { PlanTopicSign } from "@/components/StudyPlan/PlanTopicSign";
import type { PlanDay } from "@/lib/types/studyPlan";
import {
  homeDay,
  openExamStep,
  planExamHref,
  type PlanDayView,
} from "@/utills/helpers/planDayView";
import { daySubjects } from "@/utills/helpers/planTopics";
import {
  dayStatus,
  openExtraStep,
  opensByCatchUp,
} from "@/utills/helpers/studyPlanProgress";

type AppPlanAfterDayProps = {
  view: PlanDayView;
  /** The button under the day opens the full exam already. */
  examOnButton: boolean;
  onStep: (step: number) => void;
};

/** Under a finished day: when the next one opens, what is optional, the partner, then the day's steps to repeat. */
export function AppPlanAfterDay({
  view,
  examOnButton,
  onStep,
}: AppPlanAfterDayProps) {
  const t = useTranslations("StudyPlan");
  const { plan, days, index, today } = view;
  const day = days[index];
  const nextDay: PlanDay | undefined = days[index + 1];
  const nextWaits =
    index === homeDay(view) &&
    dayStatus(plan, days, index + 1, today) === "locked";
  const extraStep = openExtraStep(plan, day);
  const examStep = examOnButton ? null : openExamStep(plan, day);

  return (
    <>
      {nextDay && nextWaits && <NextDay day={nextDay} />}
      {opensByCatchUp(plan, days, index + 1, today) && (
        <p className="px-4 pt-4 text-body font-semibold">
          {t("catchUpNextDay")}
        </p>
      )}
      <div className="mt-2 divide-y divide-line">
        {extraStep != null && (
          <AppRow
            label={t("stepExtra")}
            value={t("stepQuestions", {
              count: day.steps[extraStep].questionCount,
            })}
            onClick={() => onStep(extraStep)}
          />
        )}
        {examStep != null && (
          <AppRow
            label={t("stepExam")}
            value={t("stepOptional")}
            href={planExamHref(plan.categoryId, index, examStep)}
          />
        )}
      </div>
      <AdSlot slot="plan" variant="row" className="px-4 pt-2 pb-5" />
      <h3 className="border-t border-line px-4 pt-4 pb-1 font-bold">
        {t("daySteps")}
      </h3>
    </>
  );
}

function NextDay({ day }: { day: PlanDay }) {
  const t = useTranslations("StudyPlan");
  return (
    <div className="px-4 pt-4">
      <p className="text-body leading-snug font-semibold">
        {t("nextDayOpens", { n: day.index + 1 })}
      </p>
      <p className="mt-0.5 text-sm text-fg-muted">
        {t("tomorrowLength", { minutes: day.minutes })}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {daySubjects(day).map((id) => (
          <PlanTopicSign key={id} subjectId={id} size="tile" />
        ))}
      </div>
    </div>
  );
}
