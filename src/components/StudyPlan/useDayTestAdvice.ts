import { useTranslations } from "next-intl";
import { PLAN_TEST_REPEAT_LESSONS_SHARE } from "@/CONSTS/studyPlan";
import type { PlanRepeatAdvice } from "@/utills/helpers/hooks/usePlanDayRun";
import {
  dayTestActions,
  type DayTestAction,
} from "@/utills/helpers/planAdvice";

/** A graded day exam and where its buttons lead. */
export type GradedDayTestProps = {
  correct: number;
  total: number;
  /** Mistakes the test forgives. */
  allowed: number;
  /** Questions answered wrong; unanswered ones have nothing to look through. */
  reviewCount: number;
  onReview: () => void;
  onRetry: () => void;
  onFixMistakes: () => void;
  repeat: PlanRepeatAdvice;
  onBack: () => void;
};

/** What the result of a day exam says and offers (`dayTestActions`), in words. */
export function useDayTestAdvice({
  correct,
  total,
  allowed,
  reviewCount,
  onReview,
  onRetry,
  onFixMistakes,
  repeat,
  onBack,
}: GradedDayTestProps) {
  const t = useTranslations("StudyPlan");
  const mistakes = total - correct;
  const passed = mistakes <= allowed;
  const tooMany = mistakes > total * PLAN_TEST_REPEAT_LESSONS_SHARE;
  const { weakTopic } = repeat;

  const actions = {
    toDay: { label: t("testBack"), onClick: onBack },
    review: { label: `${t("testReview")} (${reviewCount})`, onClick: onReview },
    fix: { label: t("fixDayMistakes"), onClick: onFixMistakes },
    lesson: {
      label: t(weakTopic ? "repeatLesson" : "repeatLessons"),
      onClick: repeat.onOpen,
    },
    retry: { label: t("testRetry"), onClick: onRetry },
  } satisfies Record<DayTestAction, { label: string; onClick: () => void }>;

  const advice = () => {
    if (!tooMany) return t("testFailedFix");
    return t(weakTopic ? "testFailedTopic" : "testFailedRepeat");
  };

  return {
    mistakes,
    passed,
    /** Why it was not enough and what helps; null after a passed try. */
    advice: passed
      ? null
      : `${t("testNeeded", { need: total - allowed, total })} ${advice()}`,
    /** Only a failed try points at a topic. */
    weakTopic: passed ? null : weakTopic,
    actions: dayTestActions({
      passed,
      tooMany,
      hasWeakTopic: !!weakTopic,
      hasReview: reviewCount > 0,
    }).map((action) => actions[action]),
  };
}
