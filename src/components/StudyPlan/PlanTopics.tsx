import { useLocale, useTranslations } from "next-intl";
import { getSubjectName } from "@/CONSTS/subjects";

type PlanTopicsProps = {
  /** Subject ids of the finished topics (`planTopics`). */
  finished: number[];
  total: number;
};

/** What the learner has got through. Hidden until the first topic is finished: "0 / 32" would only discourage a beginner. */
export function PlanTopics({ finished, total }: PlanTopicsProps) {
  const t = useTranslations("StudyPlan");
  const locale = useLocale();
  if (finished.length === 0) return null;

  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-fg">
        {t("topicsTitle")}: {finished.length} / {total}
      </p>
      <ul className="flex flex-wrap gap-1.5">
        {finished.map((id) => (
          <li
            key={id}
            className="rounded-xs bg-success-soft px-2.5 py-1 text-xs font-medium text-fg"
          >
            {getSubjectName(id, locale)}
          </li>
        ))}
      </ul>
    </div>
  );
}
