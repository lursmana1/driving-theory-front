"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { AppExamNumbers } from "@/components/AppExam/AppExamNumbers";
import {
  AppCloseButton,
  AppScreen,
  AppScreenTop,
} from "@/components/AppParts/AppScreen";
import { examCtaPillBase } from "@/layoutComponents/Header/headerStyles";
import type { ExamQuestion } from "@/lib/types/exam";
import type { ExamQuestionState } from "@/utills/helpers/examQuestionStates";
import { useTicketAnswers } from "@/utills/helpers/hooks/useTicketAnswers";
import { useTicketDeck } from "@/utills/helpers/hooks/useTicketDeck";
import { useTopicProgress } from "@/utills/helpers/hooks/useTopicProgress";
import { nextOpenTopic, ticketState } from "@/utills/helpers/ticketAnswers";
import type { TicketFilter } from "@/utills/helpers/ticketDeck";
import { AppTicketsMessage } from "./AppTicketsMessage";
import { AppTicketsRound } from "./AppTicketsRound";

type AppTopicEndProps = {
  categoryId: number;
  topic: { id: number; name: string };
  onOpenTickets: (filter: TicketFilter) => void;
  /** From its first ticket again. */
  onStartOver: () => void;
  onLeave: () => void;
};

/** After the last ticket of a topic: how many are right, every number in its colour, the mistakes or the next topic. */
export function AppTopicEnd({
  categoryId,
  topic,
  onOpenTickets,
  onStartOver,
  onLeave,
}: AppTopicEndProps) {
  const t = useTranslations("AppTickets");
  const titleRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => titleRef.current?.focus({ preventScroll: true }), []);

  const { answers } = useTicketAnswers();
  const topics = useTopicProgress(categoryId);
  const deck = useTicketDeck({ categoryId, subjectId: topic.id }, 0, true);
  const [round, setRound] = useState<{
    tickets: ExamQuestion[];
    first: number;
  } | null>(null);

  const { status, retry } = deck;
  const isReady = status === "ready";
  const tickets = isReady ? Object.values(deck.tickets ?? {}) : [];
  const states = tickets.map(({ id }) => ticketState(answers, id));
  const inState = (wanted: ExamQuestionState) =>
    tickets.filter((_, i) => states[i] === wanted);
  const mistakes = inState("wrong");
  const skipped = inState("open");
  const right = tickets.length - mistakes.length - skipped.length;
  const isDone = isReady && right === tickets.length;
  const next = nextOpenTopic(topics, topic.id);

  /** The tickets in the same state as this one, starting with it. */
  const openNumber = (index: number) => {
    const alike = inState(states[index]);
    setRound({ tickets: alike, first: alike.indexOf(tickets[index]) });
  };

  const actions: { label: string; onClick: () => void }[] = [];
  if (mistakes.length > 0) {
    actions.push({
      label: t("fixMistakes", { count: mistakes.length }),
      onClick: () => setRound({ tickets: mistakes, first: 0 }),
    });
  } else if (skipped.length > 0) {
    actions.push({
      label: t("continue"),
      onClick: () => setRound({ tickets: skipped, first: 0 }),
    });
  }
  // Not before the result is there: the first button would change under the finger.
  if (isReady && next) {
    actions.push({
      label: t("nextTopic", { name: next.name }),
      onClick: () => onOpenTickets({ categoryId, subjectId: next.id }),
    });
  }
  if (isDone) actions.push({ label: t("startOver"), onClick: onStartOver });

  const renderNumbers = () => {
    if (status !== "ready") {
      return <AppTicketsMessage status={status} onRetry={retry} />;
    }
    return (
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5">
        <AppExamNumbers
          states={states}
          canOpen={(state) => state !== "correct"}
          onOpen={openNumber}
        />
      </div>
    );
  };

  return (
    <AppScreen title={topic.name} fullScreen>
      <div
        className={`shrink-0 pb-5 text-on-hero ${isDone ? "bg-hero-done" : "bg-hero"}`}
      >
        <AppScreenTop>
          <AppCloseButton label={t("close")} onClick={onLeave} />
        </AppScreenTop>
        <div className="px-4">
          {/* The height stays while the rest of the topic loads. */}
          <p className="min-h-15 text-3xl font-semibold tabular-nums">
            {isReady && (
              <>
                <span className="text-6xl leading-none font-bold">{right}</span>{" "}
                {`/ ${tickets.length}`}
              </>
            )}
          </p>
          <h2
            ref={titleRef}
            tabIndex={-1}
            className="mt-2 text-xl leading-snug font-bold outline-none"
          >
            {topic.name}
          </h2>
          {mistakes.length > 0 && (
            <p className="mt-1 text-sm tabular-nums">
              {t("mistakes", { count: mistakes.length })}
            </p>
          )}
        </div>
      </div>

      {renderNumbers()}

      <div className="flex shrink-0 flex-col gap-2 px-4 pt-2 pb-safe-bar">
        {actions.map(({ label, onClick }, i) => (
          <button
            key={label}
            type="button"
            onClick={onClick}
            className={`min-h-12 px-3 py-2 active:scale-98 ${i === 0 ? examCtaPillBase : "rounded-control bg-surface-strong font-semibold"}`}
          >
            {label}
          </button>
        ))}
      </div>

      {round && (
        <AppTicketsRound
          title={topic.name}
          tickets={round.tickets}
          first={round.first}
          onClose={() => setRound(null)}
        />
      )}
    </AppScreen>
  );
}
