"use client";

import { useState } from "react";
import type { TicketFilter } from "@/utills/helpers/ticketDeck";
import { useTicketByNumber } from "@/utills/helpers/hooks/useTicketByNumber";
import { AppTicket } from "./AppTicket";
import { AppTicketsMessage } from "./AppTicketsMessage";
import { AppTicketsScreen } from "./AppTicketsScreen";

type AppSingleTicketProps = {
  questionId: string;
  filter: TicketFilter;
  onChoose: (filter: TicketFilter) => void;
  /** Back to the list, where the learner stopped. */
  onLeave: () => void;
};

/** One ticket found by its number or opened from the profile. „Next“ goes on with the list. Key it by the number. */
export function AppSingleTicket({
  questionId,
  filter,
  onChoose,
  onLeave,
}: AppSingleTicketProps) {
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
    <AppTicketsScreen
      title={`#${questionId}`}
      filter={filter}
      onChoose={onChoose}
    >
      {renderBody()}
    </AppTicketsScreen>
  );
}
