import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import AppSigns from "@/components/AppSigns/AppSigns";
import { ExtraMessages } from "@/i18n/ExtraMessages";
import { getAppSignGroups } from "@/lib/appSigns";
import { pageMeta } from "@/lib/pageMeta";
import { APP_SIGNS_HREF } from "@/utills/helpers/appMode";

type AppSignsPageProps = { params: Promise<{ locale: string }> };

/** Not for search engines: the website's signs are at `/signs`. */
export async function generateMetadata({ params }: AppSignsPageProps) {
  const { locale } = await params;
  return pageMeta("home", { locale, path: APP_SIGNS_HREF, index: false });
}

/** Every sign with its text comes with the page: opening one, the next one and the search need no connection. */
export default async function AppSignsPage({ params }: AppSignsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("SignsPage");
  const groups = getAppSignGroups(locale, (number) =>
    t("markingLabel", { number }),
  );
  return (
    <ExtraMessages namespaces={["AppTickets"]}>
      {/* The address is read on the phone, so the page itself is the same file for everyone. */}
      <Suspense>
        <AppSigns groups={groups} />
      </Suspense>
    </ExtraMessages>
  );
}
