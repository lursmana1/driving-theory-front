"use client";

import { useState, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { LineIcon } from "@/components/Icon/LineIcon";
import BottomSheet from "@/components/ui/BottomSheet";
import { getCategoryById } from "@/CONSTS/categories";
import { getSubjectName } from "@/CONSTS/subjects";
import { useRouter } from "@/i18n/navigation";
import HeaderLogo from "@/layoutComponents/Header/HeaderLogo";
import { APP_TICKETS_HREF } from "@/utills/helpers/appMode";
import type { TicketFilter } from "@/utills/helpers/ticketDeck";
import { AppTicketsChooser } from "./AppTicketsChooser";

type AppTicketsScreenProps = {
  /** „12 / 898“, or the number of a single ticket. */
  title: string;
  /** How far in the list, 0–1; left out for a single ticket. */
  progress?: number;
  filter: TicketFilter;
  onChoose: (filter: TicketFilter) => void;
  /** The ticket and the row under it. */
  children: ReactNode;
};

/** The frame of the app's tickets: one screen tall, a slim top row instead of the website's header. */
export function AppTicketsScreen({
  title,
  progress = 0,
  filter,
  onChoose,
  children,
}: AppTicketsScreenProps) {
  const t = useTranslations("AppTickets");
  const tTickets = useTranslations("Tickets");
  const tHeader = useTranslations("Header");
  const locale = useLocale();
  const router = useRouter();
  /** `visit` counts the openings: each one starts from the choice in use, not from an abandoned one. */
  const [chooser, setChooser] = useState({ open: false, visit: 0 });

  const topic =
    filter.subjectId == null
      ? tTickets("allSubjects")
      : getSubjectName(filter.subjectId, locale);
  const choice = `${getCategoryById(filter.categoryId)?.name} · ${topic}`;

  const openChooser = () =>
    setChooser(({ visit }) => ({ open: true, visit: visit + 1 }));
  const closeChooser = () =>
    setChooser(({ visit }) => ({ open: false, visit }));

  const choose = (next: TicketFilter) => {
    closeChooser();
    onChoose(next);
  };
  const openTicket = (questionId: string) => {
    closeChooser();
    router.push(`${APP_TICKETS_HREF}?questionId=${questionId}`);
  };

  return (
    <main className="stage-as-page fixed inset-x-0 top-0 bottom-(--app-tab-bar) mx-auto flex max-w-2xl animate-app-page flex-col bg-canvas font-georgian text-fg">
      <h1 className="sr-only">{tHeader("navTickets")}</h1>
      <div className="flex h-13 shrink-0 items-center gap-3 px-4 select-none">
        <HeaderLogo />
        <p className="shrink-0 text-lg font-bold tabular-nums">{title}</p>
        <button
          type="button"
          onClick={openChooser}
          aria-haspopup="dialog"
          className="ml-auto flex h-11 min-w-0 items-center gap-1 text-sm font-semibold text-accent"
        >
          <span className="truncate">{choice}</span>
          <LineIcon name="chevronDown" className="h-4 w-4 shrink-0" />
        </button>
      </div>
      <div className="h-0.75 shrink-0 bg-line" aria-hidden>
        <div
          className="h-full origin-left bg-accent transition-transform duration-200 motion-reduce:transition-none"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {children}

      <BottomSheet
        open={chooser.open}
        onClose={closeChooser}
        label={t("choose")}
        closeLabel={t("close")}
        dimmed
      >
        {chooser.visit > 0 && (
          <AppTicketsChooser
            key={chooser.visit}
            filter={filter}
            onChoose={choose}
            onOpenTicket={openTicket}
          />
        )}
      </BottomSheet>
    </main>
  );
}
