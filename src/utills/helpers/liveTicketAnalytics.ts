import "./planAnalytics"; // declares `window.umami`

/**
 * Anonymous Umami events of live tickets (no user id): how many people who answer a ticket with an animation open it,
 * and how many watch it to the end. Never throws.
 */
export type LiveTicketEvent = "live_offer" | "live_open" | "live_finish";

export function trackLiveTicket(event: LiveTicketEvent, ticket: string | number, answered: boolean) {
  try {
    window.umami?.track(event, { ticket: String(ticket), answered });
  } catch {
    // Analytics must never break the ticket.
  }
}
