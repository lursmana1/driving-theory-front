"use client";

import { useSearchParams } from "next/navigation";
import {
  readTicketLink,
  ticketListQuery,
  type TicketFilter,
} from "@/utills/helpers/ticketDeck";
import { useAddressEntry } from "./useAddressEntry";

function urlWith(query: Record<string, string>): URL {
  const url = new URL(window.location.href);
  url.search = new URLSearchParams(query).toString();
  return url;
}

/** What is open on the app's tickets screen lives in its address: the topics, the tickets of one, or a single ticket. */
export function useTicketsAddress() {
  const link = readTicketLink(useSearchParams());
  const entry = useAddressEntry(!!link.questionId || !!link.filter);

  return {
    link,
    openTickets: (filter: TicketFilter) =>
      entry.open(urlWith(ticketListQuery(filter))),
    openTicket: (questionId: string) => entry.open(urlWith({ questionId })),
    close: () => entry.close(urlWith({})),
    /** A category in the link gives way to the learner's own. */
    dropCategory: () => window.history.replaceState(null, "", urlWith({})),
  };
}
