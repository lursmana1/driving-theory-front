"use client";

import { useSearchParams } from "next/navigation";
import {
  readTicketLink,
  ticketListQuery,
  type TicketFilter,
} from "@/utills/helpers/ticketDeck";
import { pageUrl, useAddressEntry } from "./useAddressEntry";

/** What is open on the app's tickets screen lives in its address: the topics, the tickets of one, or a single ticket. */
export function useTicketsAddress() {
  const link = readTicketLink(useSearchParams());
  const entry = useAddressEntry(!!link.questionId || !!link.filter);

  return {
    link,
    openTickets: (filter: TicketFilter) =>
      entry.open(pageUrl(ticketListQuery(filter))),
    openTicket: (questionId: string) => entry.open(pageUrl({ questionId })),
    close: () => entry.close(pageUrl({})),
    /** A category in the link gives way to the learner's own. */
    dropCategory: () => window.history.replaceState(null, "", pageUrl({})),
  };
}
