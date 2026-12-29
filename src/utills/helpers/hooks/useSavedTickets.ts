"use client";

import { useSyncExternalStore } from "react";
import { createPhoneStore } from "@/utills/helpers/phoneStore";
import { parseSavedTickets } from "@/utills/helpers/ticketDeck";

const store = createPhoneStore("prava.appTickets.v1", parseSavedTickets);
const notReadYet = () => null;

/** The learner's choice of tickets and where they stopped. `saved` is null until the page runs on the phone. */
export function useSavedTickets() {
  const saved = useSyncExternalStore(store.subscribe, store.read, notReadYet);
  return { saved, save: store.save };
}
