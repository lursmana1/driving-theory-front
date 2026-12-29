"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AppPagerScreen } from "@/components/AppParts/AppPagerScreen";
import { useTicketByNumber } from "@/utills/helpers/hooks/useTicketByNumber";
import { AppTicket } from "./AppTicket";
import { AppTicketsMessage } from "./AppTicketsMessage";

type AppSingleTicketProps = {
  questionId: string;
  /** Back to the topics. */
  onLeave: () => void;
};

/** One ticket found by its number or opened from the profile. Key it by the number. */
export function AppSingleTicket({ questionId, onLeave }: AppSingleTicketProps) {
  const topicsLabel = useTranslations("Tickets")("subjects");
  const { ticket, status, retry } = useTicketByNumber(questionId);
  const [picked, setPicked] = useState<string | null>(null);

  const renderBody = () => {
    if (ticket) {
      return (
        <AppTicket
          question={ticket}
          picked={picked}
          onPick={setPicked}
          direction="next"
          onNext={onLeave}
        />
      );
    }
    return (
      <AppTicketsMessage
        status={status === "ready" ? "loading" : status}
        onRetry={retry}
      />
    );
  };

  return (
    <AppPagerScreen
      title={`#${questionId}`}
      backLabel={topicsLabel}
      onLeave={onLeave}
    >
      {renderBody()}
    </AppPagerScreen>
  );
}
