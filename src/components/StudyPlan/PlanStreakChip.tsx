import Image from "next/image";
import { useTranslations } from "next-intl";
import FireImage from "../../../public/images/jpg/fire.webp";

type PlanStreakChipProps = {
  /** Study days in a row with plan work (`planStreak`); nothing is shown for 0. */
  count: number;
  /** "light" sits on the plan hero, "plain" on a normal card. */
  tone?: "light" | "plain";
};

/** The plan's streak: kept in the saved plan, so guests have it too. */
export function PlanStreakChip({ count, tone = "plain" }: PlanStreakChipProps) {
  const t = useTranslations("StudyPlan");
  if (count < 1) return null;
  const colour = tone === "light" ? "text-on-hero" : "text-fg";
  return (
    <p className={`flex items-center gap-2 text-sm font-semibold ${colour}`}>
      <Image src={FireImage} alt="" aria-hidden className="h-5 w-auto" />
      {t("planStreak", { count })}
    </p>
  );
}
