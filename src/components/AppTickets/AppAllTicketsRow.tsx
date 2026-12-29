import { useTranslations } from "next-intl";
import { LineIcon } from "@/components/Icon/LineIcon";

type AppAllTicketsRowProps = {
  /** Tickets answered right the last time. */
  right: number;
  /** 0 while the counts are not there. */
  total: number;
  onOpen: () => void;
};

/** „ყველა საკითხი“ above the topics: every ticket of the category in one list. */
export function AppAllTicketsRow({
  right,
  total,
  onOpen,
}: AppAllTicketsRowProps) {
  const t = useTranslations("AppTickets");
  const title = useTranslations("Tickets")("allSubjects");
  const isStarted = right > 0;
  const count = isStarted
    ? t("rightOfTickets", { right, count: total })
    : t("tickets", { count: total });

  return (
    <button
      type="button"
      onClick={onOpen}
      className="flex min-h-20 w-full shrink-0 items-center gap-3 bg-hero px-4 py-3.5 text-left text-on-hero active:brightness-90"
    >
      <span className="min-w-0 flex-1">
        <span className="block text-2xl leading-tight font-bold">{title}</span>
        {/* The line keeps its place while the counts load. */}
        <span className="mt-0.5 block min-h-5 text-sm tabular-nums">
          {total > 0 && count}
        </span>
        {isStarted && total > 0 && (
          <span
            aria-hidden
            className="mt-2 block h-1 overflow-hidden rounded-full bg-on-hero/20"
          >
            <span
              className="block h-full bg-on-hero"
              style={{ width: `${(100 * right) / total}%` }}
            />
          </span>
        )}
      </span>
      <LineIcon name="chevronDown" className="h-5 w-5 shrink-0 -rotate-90" />
    </button>
  );
}
