"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { ExamQuestion } from "@/lib/types/exam";
import { createPhoneStore } from "@/utills/helpers/phoneStore";
import {
  parseTicketAnswers,
  withAnswer,
  type TicketAnswers,
} from "@/utills/helpers/ticketAnswers";

const store = createPhoneStore("prava.appAnswers.v1", parseTicketAnswers);

const NO_ANSWERS: TicketAnswers = {};
const noneOnServer = () => NO_ANSWERS;

/** How every ticket was answered last on this phone, for the progress of the topics. */
export function useTicketAnswers() {
  const answers = useSyncExternalStore(
    store.subscribe,
    store.read,
    noneOnServer,
  );
  const remember = useCallback((ticket: ExamQuestion, right: boolean) => {
    store.save(withAnswer(store.read(), ticket, right));
  }, []);
  return { answers, remember };
}
