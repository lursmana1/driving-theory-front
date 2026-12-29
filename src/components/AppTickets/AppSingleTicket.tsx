"use client";

import { useState } from "react";
import { useTicketByNumber } from "@/utills/helpers/hooks/useTicketByNumber";
import { AppTicket } from "./AppTicket";
import { AppTicketsMessage } from "./AppTicketsMessage";
import { AppTicketsScreen } from "./AppTicketsScreen";

type AppSingleTicketProps = {
  questionId: string;
  /** Back to the topics. */
  onLeave: () => void;
};

/** One ticket found by its number or opened from the profile. Key it by the number. */
export function AppSingleTicket({ questionId, onLeave }: AppSingleTicketProps) {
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
    <AppTicketsScreen title={`#${questionId}`} onLeave={onLeave}>
      {renderBody()}
    </AppTicketsScreen>
  );
}
