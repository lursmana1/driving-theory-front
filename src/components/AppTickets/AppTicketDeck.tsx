"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AdSlot } from "@/components/AdSlot/AdSlot";
import ExamImagePreloader from "@/components/ExamQuiz/ExamImagePreloader";
import ExamQuestionPane from "@/components/ExamQuiz/ExamQuestionPane";
import { ADS_ENABLED } from "@/CONSTS/features";
import { runningSponsor, slotSponsor } from "@/utills/helpers/adSlots";
import {
  nextPlace,
  previousPlace,
  type DeckPlace,
  type TicketFilter,
} from "@/utills/helpers/ticketDeck";
import { useTicketDeck } from "@/utills/helpers/hooks/useTicketDeck";
import { AppTicket } from "./AppTicket";
import { AppStepBar } from "@/components/AppParts/AppStepBar";
import { AppTicketsMessage } from "./AppTicketsMessage";
import { AppTicketsScreen } from "./AppTicketsScreen";

type AppTicketDeckProps = {
  filter: TicketFilter;
  /** Where the learner stopped. */
  savedIndex: number;
  onMove: (index: number) => void;
  onChoose: (filter: TicketFilter) => void;
};

/** All tickets of one choice, one per screen. Key it by the choice. */
export function AppTicketDeck({
  filter,
  savedIndex,
  onMove,
  onChoose,
}: AppTicketDeckProps) {
  const t = useTranslations("AppTickets");
  const [onPartner, setOnPartner] = useState(false);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [pickedById, setPickedById] = useState<Record<string, string>>({});
  const { index, ticket, status, total, tickets, retry } = useTicketDeck(
    filter,
    savedIndex,
  );

  const hasPartner =
    ADS_ENABLED && !!runningSponsor(slotSponsor({ slot: "tickets" }));
  const place = { index, onPartner };
  const next = nextPlace(place, total ?? 0, hasPartner);
  const previous = previousPlace(place, hasPartner);

  /** What a tap or a swipe to that side does; nothing at the ends of the list. */
  const moveTo = (target: DeckPlace | null, side: "next" | "prev") =>
    target
      ? () => {
          setDirection(side);
          setOnPartner(target.onPartner);
          onMove(target.index);
        }
      : undefined;
  const goNext = moveTo(next, "next");
  const goPrevious = moveTo(previous, "prev");

  const renderBody = () => {
    if (status !== "ready" || !ticket) {
      return (
        <AppTicketsMessage
          status={status === "ready" ? "loading" : status}
          onRetry={retry}
        />
      );
    }
    if (onPartner) {
      return (
        <>
          <ExamQuestionPane
            questionId={`partner-${index}`}
            direction={direction}
            onPrev={goPrevious}
            onNext={goNext}
          >
            <AdSlot slot="tickets" className="px-4 pt-6" />
          </ExamQuestionPane>
          <AppStepBar onPrev={goPrevious} onNext={goNext} />
        </>
      );
    }
    const id = String(ticket.id);
    return (
      <AppTicket
        key={id}
        question={ticket}
        picked={pickedById[id] ?? null}
        onPick={(key) => setPickedById((picked) => ({ ...picked, [id]: key }))}
        direction={direction}
        onPrev={goPrevious}
        onNext={goNext}
      />
    );
  };

  const nearby = [index - 1, index, index + 1, index + 2]
    .map((i) => tickets?.[i])
    .filter((nearTicket) => nearTicket != null);

  return (
    <AppTicketsScreen
      title={total ? t("counter", { number: index + 1, total }) : ""}
      progress={total ? (index + 1) / total : 0}
      filter={filter}
      onChoose={onChoose}
    >
      {renderBody()}
      <ExamImagePreloader
        questions={nearby}
        currentIndex={ticket ? nearby.indexOf(ticket) : 0}
      />
    </AppTicketsScreen>
  );
}
