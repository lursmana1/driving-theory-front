import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { DEFAULT_CATEGORY_ID } from "@/CONSTS/categories";
import { Link } from "@/i18n/navigation";
import { AppHomePlan } from "./AppHomePlan";
import { ExamPicture, SignsPicture, TicketPicture } from "./AppHomePictures";

/**
 * First screen of the installed app: the four things the app is for and nothing else from the website
 * (owner, 2026-12-29). The plan comes first: it is the one thing to go on with every day.
 */
export default async function AppHome() {
  const t = await getTranslations("Home");
  const tApp = await getTranslations("AppHome");
  const tHeader = await getTranslations("Header");

  return (
    <main className="section space-y-3 py-4 font-georgian installed:animate-app-page">
      <h1 className="sr-only">{t("heroTitleLine1")}</h1>
      <AppHomePlan title={t("featPlanTitle")} text={t("featPlanText")} />
      <AppHomeRow
        href="/subjectpicker"
        title={tHeader("navExam")}
        text={tApp("examText")}
        picture={<ExamPicture />}
      />
      <AppHomeRow
        href={`/tickets/${DEFAULT_CATEGORY_ID}`}
        title={tHeader("navTickets")}
        text={tApp("ticketsText")}
        picture={<TicketPicture />}
      />
      <AppHomeRow
        href="/signs"
        title={tHeader("navSigns")}
        text={t("featSignsText")}
        picture={<SignsPicture />}
      />
    </main>
  );
}

type AppHomeRowProps = {
  href: string;
  title: string;
  text: string;
  /** Decoration: the text says the same. */
  picture: ReactNode;
};

function AppHomeRow({ href, title, text, picture }: AppHomeRowProps) {
  return (
    <Link
      href={href}
      className="flex min-h-26 overflow-hidden rounded-card border border-line bg-surface transition duration-100 active:scale-98 active:bg-surface-sunken"
    >
      <div
        aria-hidden
        className="relative w-32 shrink-0 border-r border-line sm:w-48"
      >
        {picture}
      </div>
      <div className="min-w-0 flex-1 px-4 py-3">
        <h2 className="text-lg font-semibold text-fg">{title}</h2>
        <p className="mt-0.5 text-sm text-fg-muted">{text}</p>
      </div>
    </Link>
  );
}
