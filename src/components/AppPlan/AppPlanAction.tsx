import { useTranslations } from "next-intl";
import { LineIcon } from "@/components/Icon/LineIcon";
import { Link } from "@/i18n/navigation";
import { examCtaPillBase } from "@/layoutComponents/Header/headerStyles";
import {
  planExamHref,
  type PlanDayAction,
  type PlanDayView,
} from "@/utills/helpers/planDayView";
import { dayStepProgress } from "@/utills/helpers/studyPlanProgress";

type AppPlanActionProps = {
  view: PlanDayView;
  action: PlanDayAction;
  mistakesCount: number;
  hasResume?: (step: number) => boolean;
  onDay: (index: number) => void;
  onStep: (step: number) => void;
  onMistakes: () => void;
};

/** `isBack`: not a step on, so without the arrow. */
type ActionButton = { label: string; isBack?: boolean } & (
  { onClick: () => void } | { href: string }
);

/** The one next thing to do (`planDayAction`), always within the thumb's reach. */
export function AppPlanAction({
  view,
  action,
  mistakesCount,
  hasResume,
  onDay,
  onStep,
  onMistakes,
}: AppPlanActionProps) {
  const t = useTranslations("StudyPlan");
  const { plan, days, index } = view;

  const button = (): ActionButton => {
    switch (action.kind) {
      case "step": {
        const isStarted =
          dayStepProgress(plan, index, days[index].steps).done > 0 ||
          !!hasResume?.(action.step);
        return {
          label: isStarted
            ? t("stepContinue")
            : t("startDay", { n: index + 1 }),
          onClick: () => onStep(action.step),
        };
      }
      case "mistakes":
        return {
          label: t("backFixMistakes", { count: mistakesCount }),
          onClick: onMistakes,
        };
      case "day":
        return {
          label: t(action.day === index + 1 ? "openNextDay" : "backToPlan"),
          isBack: action.day !== index + 1,
          onClick: () => onDay(action.day),
        };
      case "exam":
        return {
          label: t("examOpen"),
          href: planExamHref(plan.categoryId, index, action.step),
        };
    }
  };
  const target = button();
  const className = `flex h-14 w-full items-center justify-center gap-2 text-lg active:scale-98 ${examCtaPillBase}`;
  const content = (
    <>
      {target.label}
      {!target.isBack && <LineIcon name="arrowRight" className="h-5 w-5" />}
    </>
  );

  return (
    <div className="shrink-0 px-4 pt-2 pb-3">
      {"href" in target ? (
        <Link href={target.href} prefetch className={className}>
          {content}
        </Link>
      ) : (
        <button type="button" onClick={target.onClick} className={className}>
          {content}
        </button>
      )}
    </div>
  );
}
