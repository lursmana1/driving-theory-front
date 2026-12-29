import { useTranslations } from "next-intl";
import {
  AppMessage,
  AppQuestionSkeleton,
} from "@/components/AppParts/AppMessage";
import type { TicketStatus } from "@/utills/helpers/hooks/useTicketDeck";

type AppTicketsMessageProps = {
  status: Exclude<TicketStatus, "ready">;
  onRetry: () => void;
};

/** In place of the ticket: it is loading, did not load, or does not exist. */
export function AppTicketsMessage({ status, onRetry }: AppTicketsMessageProps) {
  const t = useTranslations("AppTickets");
  if (status === "loading") return <AppQuestionSkeleton />;

  const retry = { label: t("retry"), onClick: onRetry };
  return (
    <AppMessage
      text={t(status)}
      action={status === "failed" ? retry : undefined}
    />
  );
}
