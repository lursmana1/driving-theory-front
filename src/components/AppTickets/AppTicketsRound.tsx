"use client";

import { useState } from "react";
import { AppDialogScreen } from "@/components/AppParts/AppDialogScreen";
import type { ExamQuestion } from "@/lib/types/exam";
import { AppTicket } from "./AppTicket";

type AppTicketsRoundProps = {
  title: string;
  /** What is left of a topic; the same list until the round is closed, also when a mistake in it is fixed. */
  tickets: ExamQuestion[];
  /** Place of the one to start with. */
  first: number;
  onClose: () => void;
};

/** The mistakes or the skipped tickets of a topic once more. After the last one the topic's result is back. */
export function AppTicketsRound({
  title,
  tickets,
  first,
  onClose,
}: AppTicketsRoundProps) {
  const [place, setPlace] = useState<{
    index: number;
    direction: "next" | "prev";
  }>({ index: first, direction: "next" });
  const [pickedById, setPickedById] = useState<Record<string, string>>({});

  const { index, direction } = place;
  const ticket = tickets[index];
  const id = String(ticket.id);
  const previous = () => setPlace({ index: index - 1, direction: "prev" });
  const next = () => {
    if (index === tickets.length - 1) onClose();
    else setPlace({ index: index + 1, direction: "next" });
  };

  return (
    <AppDialogScreen
      title={title}
      place={{ number: index + 1, total: tickets.length }}
      onClose={onClose}
    >
      <AppTicket
        key={id}
        question={ticket}
        picked={pickedById[id] ?? null}
        onPick={(key) => setPickedById((picked) => ({ ...picked, [id]: key }))}
        direction={direction}
        onPrev={index > 0 ? previous : undefined}
        onNext={next}
      />
    </AppDialogScreen>
  );
}
