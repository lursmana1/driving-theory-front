"use client";

import { useSearchParams } from "next/navigation";
import { useRouter } from "@/i18n/navigation";
import { APP_TICKETS_HREF } from "@/utills/helpers/appMode";
import {
  filterKey,
  readTicketLink,
  withPlace,
  type TicketFilter,
} from "@/utills/helpers/ticketDeck";
import { useSavedTickets } from "@/utills/helpers/hooks/useSavedTickets";
import { AppSingleTicket } from "./AppSingleTicket";
import { AppTicketDeck } from "./AppTicketDeck";

/**
 * The app's tickets (`/app/tickets`): goes on where the learner stopped. `?questionId=` opens one ticket,
 * `?category=&subjects=` a certain choice; the website keeps its list at `/tickets/[category]`.
 */
export default function AppTickets() {
  const router = useRouter();
  const link = readTicketLink(useSearchParams());
  const { saved, save } = useSavedTickets();
  if (!saved) return null;

  const filter = link.filter ?? saved.filter;
  const openList = () => router.replace(APP_TICKETS_HREF);
  const choose = (next: TicketFilter) => {
    save(withPlace(saved, next));
    openList();
  };

  if (link.questionId) {
    return (
      <AppSingleTicket
        key={link.questionId}
        questionId={link.questionId}
        filter={filter}
        onChoose={choose}
        onLeave={openList}
      />
    );
  }
  return (
    <AppTicketDeck
      key={filterKey(filter)}
      filter={filter}
      savedIndex={saved.places[filterKey(filter)] ?? 0}
      onMove={(index) => save(withPlace(saved, filter, index))}
      onChoose={choose}
    />
  );
}
