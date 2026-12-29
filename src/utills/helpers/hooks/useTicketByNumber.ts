"use client";

import { useEffect, useState } from "react";
import { isAxiosError } from "axios";
import { useLocale } from "next-intl";
import { fetchTicket } from "@/api/questionsClient";
import type { ExamQuestion } from "@/lib/types/exam";
import type { TicketStatus } from "./useTicketDeck";

/** One ticket by its number. Key the component by the number: the hook does not reset itself. */
export function useTicketByNumber(questionId: string) {
  const lang = useLocale();
  const [ticket, setTicket] = useState<ExamQuestion | null>(null);
  const [status, setStatus] = useState<TicketStatus>("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let stale = false;
    fetchTicket(questionId, lang).then(
      (loaded) => {
        if (stale) return;
        setTicket(loaded);
        setStatus("ready");
      },
      (err: unknown) => {
        if (stale) return;
        const unknown = isAxiosError(err) && err.response?.status === 404;
        setStatus(unknown ? "empty" : "failed");
      },
    );
    return () => {
      stale = true;
    };
  }, [questionId, lang, attempt]);

  const retry = () => {
    setStatus("loading");
    setAttempt((n) => n + 1);
  };

  return { ticket, status, retry };
}
