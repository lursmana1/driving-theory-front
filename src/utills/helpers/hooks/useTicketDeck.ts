"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useLocale } from "next-intl";
import { fetchTicketBatch } from "@/api/questionsClient";
import {
  addBatch,
  clampIndex,
  filterKey,
  missingBatches,
  unloadedBatches,
  type TicketDeck,
  type TicketFilter,
} from "@/utills/helpers/ticketDeck";

export type TicketStatus = "loading" | "ready" | "empty" | "failed";

/** Outside React: a tab that is opened again has its tickets at once. */
const decks = new Map<string, TicketDeck>();
const running = new Map<string, Promise<void>>();
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

function loadBatch(
  deckKey: string,
  filter: TicketFilter,
  batch: number,
  lang: string,
): Promise<void> {
  const key = `${deckKey}#${batch}`;
  const already = running.get(key);
  if (already) return already;
  const request = fetchTicketBatch(filter, batch, lang)
    .then((loaded) => {
      decks.set(deckKey, addBatch(decks.get(deckKey), batch, loaded));
      listeners.forEach((notify) => notify());
    })
    .finally(() => running.delete(key));
  running.set(key, request);
  return request;
}

const nothingOnServer = () => undefined;

const keyOf = (lang: string, filter: TicketFilter) =>
  `${lang}:${filterKey(filter)}`;

/** Loads the tickets around `index` before their screen opens. */
export function loadTicketsAhead(
  filter: TicketFilter,
  index: number,
  lang: string,
) {
  const deckKey = keyOf(lang, filter);
  for (const batch of missingBatches(decks.get(deckKey), index)) {
    loadBatch(deckKey, filter, batch, lang).catch(() => {
      // The screen itself asks again and says so when it fails.
    });
  }
}

/**
 * The tickets of one choice, loaded in batches around the ticket at `wantedIndex`, or with `isWhole` all of them (then
 * „ready“ means every ticket is there).
 */
export function useTicketDeck(
  filter: TicketFilter,
  wantedIndex: number,
  isWhole = false,
) {
  const lang = useLocale();
  const { categoryId, subjectId } = filter;
  const deckKey = keyOf(lang, filter);
  const deck = useSyncExternalStore(
    subscribe,
    () => decks.get(deckKey),
    nothingOnServer,
  );
  const [hasFailed, setHasFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const total = deck?.total;
  const index = total == null ? wantedIndex : clampIndex(wantedIndex, total);

  useEffect(() => {
    let stale = false;
    const loaded = decks.get(deckKey);
    const missing = isWhole
      ? unloadedBatches(loaded)
      : missingBatches(loaded, index);
    for (const batch of missing) {
      loadBatch(deckKey, { categoryId, subjectId }, batch, lang).then(
        () => !stale && setHasFailed(false),
        () => !stale && setHasFailed(true),
      );
    }
    return () => {
      stale = true;
    };
    // `total`: with the first batch the neighbours are known, so they are looked at once more.
  }, [deckKey, categoryId, subjectId, lang, index, isWhole, total, attempt]);

  const ticket = deck?.tickets[index];
  const missing = isWhole ? unloadedBatches(deck) : missingBatches(deck, index);
  const hasAll = !!ticket && (!isWhole || missing.length === 0);
  const status = deckStatus(hasAll, missing, hasFailed);

  return {
    index,
    ticket,
    status,
    total,
    tickets: deck?.tickets,
    retry: () => {
      setHasFailed(false);
      setAttempt((n) => n + 1);
    },
  };
}

function deckStatus(
  hasTickets: boolean,
  missing: number[],
  hasFailed: boolean,
): TicketStatus {
  if (hasTickets) return "ready";
  if (missing.length === 0) return "empty";
  return hasFailed ? "failed" : "loading";
}
