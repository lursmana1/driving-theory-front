"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AdSlot } from "@/components/AdSlot/AdSlot";
import { AppPagerScreen } from "@/components/AppParts/AppPagerScreen";
import { AppStepBar } from "@/components/AppParts/AppStepBar";
import ExamImagePreloader from "@/components/ExamQuiz/ExamImagePreloader";
import ExamQuestionPane from "@/components/ExamQuiz/ExamQuestionPane";
import { ADS_ENABLED } from "@/CONSTS/features";
import { getSubjectName } from "@/CONSTS/subjects";
import { runningSponsor, slotSponsor } from "@/utills/helpers/adSlots";
import {
  isPastEnd,
  nextPlace,
  previousPlace,
  type DeckPlace,
  type TicketFilter,
} from "@/utills/helpers/ticketDeck";
import { useTicketDeck } from "@/utills/helpers/hooks/useTicketDeck";
import { AppTicket } from "./AppTicket";
import { AppTicketsMessage } from "./AppTicketsMessage";
import { AppTopicEnd } from "./AppTopicEnd";

type AppTicketDeckProps = {
  filter: TicketFilter;
  /** Where the learner stopped; one past the last ticket is the end of the topic. */
  savedIndex: number;
  onMove: (index: number) => void;
  /** Another topic. */
  onOpenTickets: (filter: TicketFilter) => void;
  /** Back to the topics. */
  onLeave: () => void;
};

/** The tickets of one topic or of all of them, one per screen, then the topic's result. Key it by the choice. */
export function AppTicketDeck({
  filter,
  savedIndex,
  onMove,
  onOpenTickets,
  onLeave,
}: AppTicketDeckProps) {
  const locale = useLocale();
  const t = useTranslations("Tickets");
  const [onPartner, setOnPartner] = useState(false);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [pickedById, setPickedById] = useState<Record<string, string>>({});
  const { index, ticket, status, total, tickets, retry } = useTicketDeck(
    filter,
    savedIndex,
  );

  const { categoryId, subjectId } = filter;
  const title =
    subjectId == null ? t("allSubjects") : getSubjectName(subjectId, locale);
  const hasPartner =
    ADS_ENABLED && !!runningSponsor(slotSponsor({ slot: "tickets" }));
  const place = { index, onPartner };
  const previous = previousPlace(place, hasPartner);

  const moveTo = (target: DeckPlace, side: "next" | "prev") => {
    setDirection(side);
    setOnPartner(target.onPartner);
    onMove(target.index);
  };
  const startOver = () => {
    setPickedById({});
    moveTo({ index: 0, onPartner: false }, "next");
  };
  const goPrevious = previous ? () => moveTo(previous, "prev") : undefined;
  const goNext = () => {
    const next = nextPlace(place, total ?? 0, hasPartner);
    if (subjectId != null || !isPastEnd(next.index, total ?? 0)) {
      moveTo(next, "next");
      return;
    }
    // Hundreds of tickets of all topics have no result of their own: the list of topics shows it.
    onMove(0);
    onLeave();
  };

  if (subjectId != null && isPastEnd(savedIndex, total ?? 0)) {
    return (
      <AppTopicEnd
        categoryId={categoryId}
        topic={{ id: subjectId, name: title }}
        onOpenTickets={onOpenTickets}
        onStartOver={startOver}
        onLeave={onLeave}
      />
    );
  }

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
    <AppPagerScreen
      title={title}
      place={total ? { number: index + 1, total } : undefined}
      backLabel={t("subjects")}
      onLeave={onLeave}
    >
      {renderBody()}
      <ExamImagePreloader
        questions={nearby}
        currentIndex={ticket ? nearby.indexOf(ticket) : 0}
      />
    </AppPagerScreen>
  );
}
