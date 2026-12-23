import { useLocale, useTranslations } from "next-intl";
import { getSubjectName } from "@/CONSTS/subjects";
import { PLAN_LISTED_TOPICS } from "@/CONSTS/studyPlan";
import type { PlanDay } from "@/lib/types/studyPlan";
import { daySubjects } from "@/utills/helpers/planTopics";
import { PlanTopicSign } from "./PlanTopicSign";

/** A day's topics, one per line with its sign. A short plan's long day shows the first ones and "+n". */
export function PlanTopicList({
  day,
}: {
  day: Pick<PlanDay, "kind" | "lessons">;
}) {
  const t = useTranslations("StudyPlan");
  const locale = useLocale();
  if (day.kind === "review") {
    return <p className="text-base font-semibold">{t("reviewDay")}</p>;
  }

  const subjects = daySubjects(day);
  // "+1" would take the line the topic itself fits on.
  const fits = subjects.length <= PLAN_LISTED_TOPICS + 1;
  const listed = fits ? subjects : subjects.slice(0, PLAN_LISTED_TOPICS);
  const hidden = subjects.length - listed.length;

  return (
    <ul className="space-y-2">
      {listed.map((id) => (
        <li
          key={id}
          className="flex items-center gap-3 text-base font-semibold leading-snug"
        >
          <PlanTopicSign subjectId={id} />
          {getSubjectName(id, locale)}
        </li>
      ))}
      {hidden > 0 && (
        <li className="pl-12 text-sm">{t("moreTopics", { count: hidden })}</li>
      )}
    </ul>
  );
}
