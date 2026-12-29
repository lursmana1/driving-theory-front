import Image from "next/image";
import { useTranslations } from "next-intl";
import FireImage from "../../../public/images/jpg/fire.webp";

type PlanStreakChipProps = {
  /** Study days in a row with plan work (`planStreak`); nothing is shown for 0. */
  count: number;
  /** Instead of „… on the plan“, where the plan is all around it. */
  label?: string;
};

/** The plan's streak, on a board: kept in the saved plan, so guests have it too. */
export function PlanStreakChip({ count, label }: PlanStreakChipProps) {
  const t = useTranslations("StudyPlan");
  if (count < 1) return null;
  return (
    <p className="flex items-center gap-2 text-sm font-semibold text-on-hero">
      <Image src={FireImage} alt="" aria-hidden className="h-5 w-auto" />
      {label ?? t("planStreak", { count })}
    </p>
  );
}
