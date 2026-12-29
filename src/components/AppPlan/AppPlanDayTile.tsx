import { useTranslations } from "next-intl";
import type { DayStatus } from "@/utills/helpers/studyPlanProgress";

type AppPlanDayTileProps = {
  index: number;
  status: DayStatus;
  /** The day on the screen. */
  isShown: boolean;
  /** Colours and width: they differ on the board and in the sheet. */
  className: string;
  onOpen: () => void;
};

/** Read out after the day's number. */
const STATUS_KEY = {
  done: "statusDone",
  open: "today",
  locked: "statusLocked",
} as const satisfies Record<DayStatus, string>;

/** A day of the plan as its number. */
export function AppPlanDayTile({
  index,
  status,
  isShown,
  className,
  onOpen,
}: AppPlanDayTileProps) {
  const t = useTranslations("StudyPlan");
  const n = index + 1;
  // Today's tile stands out by its colour already.
  const ring = isShown && status !== "open" ? "ring-2 ring-offset-2" : "";
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${t("dayLabel", { n })}, ${t(STATUS_KEY[status])}`}
      aria-current={isShown ? "step" : undefined}
      className={`flex h-11 items-center justify-center rounded-control text-sm font-semibold tabular-nums active:scale-95 ${ring} ${className}`}
    >
      {n}
    </button>
  );
}
