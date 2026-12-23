import { useLocale, useTranslations } from "next-intl";
import { getSubjectName } from "@/CONSTS/subjects";

type PlanTopicsProps = {
  /** Subject ids of the finished topics (`planTopics`). */
  finished: number[];
  total: number;
  className?: string;
};

/**
 * What the learner has got through, by name: "3 of 20 topics" says more than a ticket count.
 * Hidden until the first topic is finished: "0 of 32" would only discourage a beginner.
 */
export function PlanTopics({
  finished,
  total,
  className = "",
}: PlanTopicsProps) {
  const t = useTranslations("StudyPlan");
  const locale = useLocale();
  if (finished.length === 0) return null;

  return (
    <section
      className={`space-y-3 rounded-card border border-line bg-surface p-4 shadow-card ${className}`}
    >
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <h3 className="font-semibold text-fg">{t("topicsTitle")}</h3>
        <span className="tabular-nums text-fg-muted">
          {finished.length} / {total}
        </span>
      </div>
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
    </section>
  );
}
