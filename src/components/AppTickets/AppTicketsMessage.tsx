import { useTranslations } from "next-intl";
import { outlinePillBase } from "@/layoutComponents/Header/headerStyles";
import type { TicketStatus } from "@/utills/helpers/hooks/useTicketDeck";

type AppTicketsMessageProps = {
  status: Exclude<TicketStatus, "ready">;
  onRetry: () => void;
};

/** In place of the ticket: it is loading, did not load, or does not exist. */
export function AppTicketsMessage({ status, onRetry }: AppTicketsMessageProps) {
  const t = useTranslations("AppTickets");
  if (status === "loading") return <AppTicketSkeleton />;

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
      <p role="alert" className="text-fg-muted">
        {t(status)}
      </p>
      {status === "failed" && (
        <button
          type="button"
          onClick={onRetry}
          className={`h-12 px-6 ${outlinePillBase}`}
        >
          {t("retry")}
        </button>
      )}
    </div>
  );
}

/** The shape of a ticket: photo, question, three answers. */
export function AppTicketSkeleton() {
  return (
    <div
      aria-hidden
      className="flex-1 space-y-2 overflow-hidden motion-safe:animate-pulse"
    >
      <div className="aspect-[1006/472] bg-surface-sunken" />
      <div className="space-y-2 px-4 pt-3">
        <div className="mb-4 h-14 rounded-card bg-surface-sunken" />
        <div className="h-12 rounded-control bg-surface-sunken" />
        <div className="h-12 rounded-control bg-surface-sunken" />
        <div className="h-12 rounded-control bg-surface-sunken" />
      </div>
    </div>
  );
}
