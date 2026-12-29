"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { AppBackButton, AppScreen, AppScreenTop } from "./AppScreen";

type AppPagerScreenProps = {
  /** What is gone through: a topic, a group of signs, the number of a single ticket. */
  title: string;
  /** How far in the list; left out for a single ticket. */
  place?: { number: number; total: number };
  /** Where ← leads, for screen readers. */
  backLabel: string;
  onLeave: () => void;
  /** The ticket or the sign and the row under it. */
  children: ReactNode;
};

/** The frame of what is gone through one by one, over the whole screen: back to the list, what is open, how far. */
export function AppPagerScreen({
  title,
  place,
  backLabel,
  onLeave,
  children,
}: AppPagerScreenProps) {
  const t = useTranslations("AppTickets");
  return (
    <AppScreen title={title} fullScreen>
      <AppScreenTop>
        <AppBackButton label={backLabel} onClick={onLeave} />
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
