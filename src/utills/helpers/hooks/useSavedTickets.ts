"use client";

import { useSyncExternalStore } from "react";
import {
  parseSavedTickets,
  type SavedTickets,
} from "@/utills/helpers/ticketDeck";

const STORAGE_KEY = "prava.appTickets.v1";

/** In memory first: the screen keeps working when the phone refuses to store anything. */
let saved: SavedTickets | null = null;
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

function read(): SavedTickets {
  if (saved) return saved;
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage is blocked: start from the beginning.
  }
  saved = parseSavedTickets(raw);
  return saved;
}

function save(next: SavedTickets) {
  saved = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage is full or blocked: the place lasts until the app is closed.
  }
  listeners.forEach((notify) => notify());
}

const notReadYet = () => null;

/** The learner's choice of tickets and where they stopped. `saved` is null until the page runs on the phone. */
export function useSavedTickets() {
  return { saved: useSyncExternalStore(subscribe, read, notReadYet), save };
}
