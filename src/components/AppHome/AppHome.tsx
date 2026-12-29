import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  APP_EXAM_HREF,
  APP_SIGNS_HREF,
  APP_TICKETS_HREF,
} from "@/utills/helpers/appMode";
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
    <main className="font-georgian installed:animate-app-page">
      <h1 className="sr-only">{t("heroTitleLine1")}</h1>
      <AppHomePlan title={t("featPlanTitle")} text={t("featPlanText")} />
      <div className="section space-y-3 py-3">
        <AppHomeRow
          href={APP_EXAM_HREF}
          title={tHeader("navExam")}
          text={tApp("examText")}
          picture={<ExamPicture />}
        />
        <AppHomeRow
          href={APP_TICKETS_HREF}
          title={tHeader("navTickets")}
          text={tApp("ticketsText")}
          picture={<TicketPicture />}
        />
        <AppHomeRow
          href={APP_SIGNS_HREF}
          title={tHeader("navSigns")}
          text={t("featSignsText")}
          picture={<SignsPicture />}
        />
      </div>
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
      className="flex min-h-26 transition duration-100 active:scale-98 active:opacity-80"
    >
      <div
        aria-hidden
        className="relative w-32 shrink-0 overflow-hidden rounded-card sm:w-48"
      >
        {picture}
      </div>
      <div className="min-w-0 flex-1 self-center pl-4">
        <h2 className="text-lg font-semibold text-fg">{title}</h2>
        <p className="mt-0.5 text-sm text-fg-muted">{text}</p>
      </div>
    </Link>
  );
}
