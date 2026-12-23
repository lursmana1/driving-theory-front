import { useLocale, useTranslations } from "next-intl";
import { getSubjectName } from "@/CONSTS/subjects";
import { PlanFold } from "./PlanFold";

type PlanTopicsProps = {
  /** Subject ids of the finished topics (`planTopics`). */
  finished: number[];
  total: number;
};

/**
 * What the learner has got through: "3 / 20 topics" on one line, the names behind a tap (a late plan has 30).
 * Hidden until the first topic is finished: "0 / 32" would only discourage a beginner.
 */
export function PlanTopics({ finished, total }: PlanTopicsProps) {
  const t = useTranslations("StudyPlan");
  const locale = useLocale();
  if (finished.length === 0) return null;

  return (
    <PlanFold title={t("topicsTitle")} count={`${finished.length} / ${total}`}>
      <ul className="flex flex-wrap gap-1.5 p-4">
        {finished.map((id) => (
          <li
            key={id}
            className="rounded-xs bg-success-soft px-2.5 py-1 text-xs font-medium text-fg"
          >
            {getSubjectName(id, locale)}
          </li>
        ))}
      </ul>
    </PlanFold>
  );
}
