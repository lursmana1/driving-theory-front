"use client";

import { useEffect, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AppScreen, AppScreenTop } from "@/components/AppParts/AppScreen";
import { LineIcon } from "@/components/Icon/LineIcon";
import HeaderLogo from "@/layoutComponents/Header/HeaderLogo";
import { examCtaPillBase } from "@/layoutComponents/Header/headerStyles";
import { loadTicketsAhead } from "@/utills/helpers/hooks/useTicketDeck";
import { useTopicProgress } from "@/utills/helpers/hooks/useTopicProgress";
import {
  continueFilter,
  filterKey,
  type SavedTickets,
  type TicketFilter,
} from "@/utills/helpers/ticketDeck";
import { AppAllTicketsRow } from "./AppAllTicketsRow";
import { AppTicketsCategory } from "./AppTicketsCategory";
import { AppTopicRow } from "./AppTopicRow";

type AppTicketTopicsProps = {
  saved: SavedTickets;
  categoryId: number;
  onOpenTickets: (filter: TicketFilter) => void;
  onOpenTicket: (questionId: string) => void;
  onCategory: (categoryId: number) => void;
};

/** The first thing under „ბილეთები“: all tickets, then every topic with how much of it is done, and „continue“. */
export function AppTicketTopics({
  saved,
  categoryId,
  onOpenTickets,
  onOpenTicket,
  onCategory,
}: AppTicketTopicsProps) {
  const t = useTranslations("AppTickets");
  const title = useTranslations("Header")("navTickets");
  const locale = useLocale();
  const listRef = useRef<HTMLUListElement>(null);

  const topics = useTopicProgress(categoryId);
  const right = topics.reduce((sum, topic) => sum + topic.right, 0);
  const total = topics.reduce((sum, topic) => sum + (topic.total ?? 0), 0);
  const goOn = continueFilter(saved, categoryId, topics);
  const canGoOn = goOn != null;
  const goOnPlace = goOn ? (saved.places[filterKey(goOn)] ?? 0) : 0;
  const currentId = goOn?.subjectId ?? null;

  useEffect(() => {
    if (!canGoOn) return;
    loadTicketsAhead({ categoryId, subjectId: currentId }, goOnPlace, locale);
  }, [canGoOn, categoryId, currentId, goOnPlace, locale]);

  // Back from a topic far down the list, it is in sight again.
  useEffect(() => {
    listRef.current
      ?.querySelector('[aria-current="step"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [currentId]);

  return (
    <AppScreen title={title}>
      <AppScreenTop>
        <HeaderLogo />
        <p aria-hidden className="min-w-0 truncate text-lg font-bold">
          {title}
        </p>
        <AppTicketsCategory
          categoryId={categoryId}
          onCategory={onCategory}
          onOpenTicket={onOpenTicket}
        />
      </AppScreenTop>
      <AppAllTicketsRow
        right={right}
        total={total}
        onOpen={() => onOpenTickets({ categoryId, subjectId: null })}
      />
      <ul
        ref={listRef}
        className="min-h-0 flex-1 divide-y divide-line overflow-y-auto overscroll-contain"
      >
        {topics.map((topic) => (
          <AppTopicRow
            key={topic.id}
            topic={topic}
            isStarted={right > 0}
            isCurrent={topic.id === currentId}
            onOpen={() => onOpenTickets({ categoryId, subjectId: topic.id })}
          />
        ))}
      </ul>
      {goOn && (
        <div className="shrink-0 px-4 pt-2 pb-3">
          <button
            type="button"
            onClick={() => onOpenTickets(goOn)}
            className={`flex h-14 w-full items-center justify-center gap-2 text-lg active:scale-98 ${examCtaPillBase}`}
          >
            {t("continue")}
            <LineIcon name="arrowRight" className="h-5 w-5" />
          </button>
        </div>
      )}
    </AppScreen>
  );
}
