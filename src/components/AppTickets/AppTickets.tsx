"use client";

import {
  filterKey,
  withCategory,
  withPlace,
  type TicketFilter,
} from "@/utills/helpers/ticketDeck";
import { useSavedTickets } from "@/utills/helpers/hooks/useSavedTickets";
import { useTicketsAddress } from "@/utills/helpers/hooks/useTicketsAddress";
import { AppSingleTicket } from "./AppSingleTicket";
import { AppTicketDeck } from "./AppTicketDeck";
import { AppTicketTopics } from "./AppTicketTopics";

/**
 * The app's tickets (`/app/tickets`): the list of topics, and over it the tickets of one topic or of all
 * (`?category=&subjects=`) or a single ticket (`?questionId=`). The website keeps its list at `/tickets/[category]`.
 */
export default function AppTickets() {
  const { link, ...address } = useTicketsAddress();
  const { saved, save } = useSavedTickets();
  if (!saved) return null;

  const placeOf = (filter: TicketFilter) =>
    saved.places[filterKey(filter)] ?? 0;
  /** The place is kept on opening too: „continue“ then leads here, also before the first „next“. */
  const openTickets = (filter: TicketFilter) => {
    save(withPlace(saved, filter, placeOf(filter)));
    address.openTickets(filter);
  };
  const chooseCategory = (categoryId: number) => {
    save(withCategory(saved, categoryId));
    if (link.categoryId != null) address.dropCategory();
  };

  if (link.questionId) {
    return (
      <AppSingleTicket
        key={link.questionId}
        questionId={link.questionId}
        onLeave={address.close}
      />
    );
  }
  if (link.filter) {
    const { filter } = link;
    return (
      <AppTicketDeck
        key={filterKey(filter)}
        filter={filter}
        savedIndex={placeOf(filter)}
        onMove={(index) => save(withPlace(saved, filter, index))}
        onOpenTickets={openTickets}
        onLeave={address.close}
      />
    );
  }
  return (
    <AppTicketTopics
      saved={saved}
      categoryId={link.categoryId ?? saved.filter.categoryId}
      onOpenTickets={openTickets}
      onOpenTicket={address.openTicket}
      onCategory={chooseCategory}
    />
  );
}
