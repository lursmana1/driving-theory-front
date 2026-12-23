import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LineIcon } from "@/components/Icon/LineIcon";

type PlanMoreLinkProps = {
  categoryId: number;
  /** The finished day whose open mistakes come first. */
  mistakes: { dayIndex: number; count: number };
  className: string;
};

/** Done for today and wants more: the day's open mistakes, else a mock exam. One link, never a list of offers. */
export function PlanMoreLink({
  categoryId,
  mistakes,
  className,
}: PlanMoreLinkProps) {
  const t = useTranslations("StudyPlan");
  const more =
    mistakes.count > 0
      ? {
          href: `/plan/day/${mistakes.dayIndex}?step=mistakes`,
          icon: "repeat" as const,
          label: t("backFixMistakes", { count: mistakes.count }),
        }
      : {
          href: `/exam?category=${categoryId}`,
          icon: "timer" as const,
          label: t("meanwhileExam"),
        };
  return (
    <Link href={more.href} className={className}>
      <LineIcon name={more.icon} className="h-4 w-4 shrink-0" />
      <span className="text-center text-balance">{more.label}</span>
    </Link>
  );
}
