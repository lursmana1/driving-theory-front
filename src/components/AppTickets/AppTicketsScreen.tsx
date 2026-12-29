"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import {
  AppBackButton,
  AppScreen,
  AppScreenTop,
} from "@/components/AppParts/AppScreen";

type AppTicketsScreenProps = {
  /** The topic, or the number of a single ticket. */
  title: string;
  /** How far in the list; left out for a single ticket. */
  place?: { number: number; total: number };
  onLeave: () => void;
  /** The ticket and the row under it. */
  children: ReactNode;
};

/** The frame of the app's tickets, over the whole screen: back to the topics, what is open, how far. */
export function AppTicketsScreen({
  title,
  place,
  onLeave,
  children,
}: AppTicketsScreenProps) {
  const t = useTranslations("AppTickets");
  const topicsLabel = useTranslations("Tickets")("subjects");
  return (
    <AppScreen title={title} fullScreen>
      <AppScreenTop>
        <AppBackButton label={topicsLabel} onClick={onLeave} />
        <p
          aria-hidden
          className="-ml-2 line-clamp-2 min-w-0 flex-1 text-body leading-tight font-bold"
        >
          {title}
        </p>
        {place && (
          <p className="shrink-0 font-bold tabular-nums">
            {t("counter", place)}
          </p>
        )}
      </AppScreenTop>
      <div className="h-0.75 shrink-0 bg-line" aria-hidden>
        <div
          className="h-full origin-left bg-accent transition-transform duration-200 motion-reduce:transition-none"
          style={{
            transform: `scaleX(${place ? place.number / place.total : 0})`,
          }}
        />
      </div>
      {children}
    </AppScreen>
  );
}
