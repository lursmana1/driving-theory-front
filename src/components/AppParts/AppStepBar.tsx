import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { LineIcon } from "@/components/Icon/LineIcon";
import {
  examCtaPillBase,
  outlinePillBase,
} from "@/layoutComponents/Header/headerStyles";

type AppStepBarProps = {
  /** Left out where there is nothing before / after. */
  onPrev?: () => void;
  onNext?: () => void;
  /** Instead of „შემდეგი“. */
  nextLabel?: string;
  /** Between the two arrows. */
  children?: ReactNode;
};

/** The row under a ticket or an exam question, within the thumb's reach. */
export function AppStepBar({
  onPrev,
  onNext,
  nextLabel,
  children,
}: AppStepBarProps) {
  const t = useTranslations("AppTickets");
  return (
    <div className="flex shrink-0 items-center gap-2 px-4 pt-2 pb-safe-bar">
      <button
        type="button"
        onClick={onPrev}
        disabled={!onPrev}
        aria-label={t("previous")}
        className={`h-12 w-12 shrink-0 disabled:opacity-40 ${outlinePillBase}`}
      >
        <LineIcon name="arrowLeft" />
      </button>
      {children}
      <AppNextButton onClick={onNext} label={nextLabel} />
    </div>
  );
}

/** „შემდეგი“: the same button under the ticket and in its explanation. */
export function AppNextButton({
  onClick,
  label,
}: {
  onClick?: () => void;
  label?: string;
}) {
  const t = useTranslations("AppTickets");
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!onClick}
      className={`flex h-12 flex-1 items-center justify-center gap-2 active:scale-98 ${examCtaPillBase}`}
    >
      {label ?? t("next")}
      <LineIcon name="arrowRight" />
    </button>
  );
}
