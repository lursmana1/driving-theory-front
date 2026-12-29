import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import AppTickets from "@/components/AppTickets/AppTickets";
import { ExtraMessages } from "@/i18n/ExtraMessages";
import { pageMeta } from "@/lib/pageMeta";
import { APP_TICKETS_HREF } from "@/utills/helpers/appMode";

type AppTicketsPageProps = { params: Promise<{ locale: string }> };

/** Not for search engines: the website's tickets are at `/tickets/[category]`. */
export async function generateMetadata({ params }: AppTicketsPageProps) {
  const { locale } = await params;
  return pageMeta("home", { locale, path: APP_TICKETS_HREF, index: false });
}

export default async function AppTicketsPage({ params }: AppTicketsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <ExtraMessages namespaces={["AppTickets"]}>
      {/* The address is read on the phone, so the page itself is the same file for everyone. */}
      <Suspense>
        <AppTickets />
      </Suspense>
    </ExtraMessages>
  );
}
