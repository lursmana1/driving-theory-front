import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { LineIcon } from "@/components/Icon/LineIcon";
import {
  examCtaPillBase,
  outlinePillBase,
} from "@/layoutComponents/Header/headerStyles";

type AppTicketsBarProps = {
  /** Left out where there is nothing before / after. */
  onPrev?: () => void;
  onNext?: () => void;
  /** Between the two arrows. */
  children?: ReactNode;
};

/** The row under the ticket, within the thumb's reach. */
export function AppTicketsBar({
  onPrev,
  onNext,
  children,
}: AppTicketsBarProps) {
  const t = useTranslations("AppTickets");
  return (
    <div className="flex shrink-0 gap-2 px-4 pt-2 pb-safe-bar">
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
      <AppTicketsNextButton onClick={onNext} />
    </div>
  );
}

/** „შემდეგი“: the same button under the ticket and in its explanation. */
export function AppTicketsNextButton({ onClick }: { onClick?: () => void }) {
  const t = useTranslations("AppTickets");
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!onClick}
      className={`flex h-12 flex-1 items-center justify-center gap-2 active:scale-98 ${examCtaPillBase}`}
    >
      {t("next")}
      <LineIcon name="arrowRight" />
    </button>
  );
}
