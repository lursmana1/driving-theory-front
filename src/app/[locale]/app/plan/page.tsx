import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import AppPlan from "@/components/AppPlan/AppPlan";
import { ExtraMessages } from "@/i18n/ExtraMessages";
import { pageMeta } from "@/lib/pageMeta";
import { APP_PLAN_HREF } from "@/utills/helpers/appMode";

type AppPlanPageProps = { params: Promise<{ locale: string }> };

/** Not for search engines: the website's study plan is at `/plan`. */
export async function generateMetadata({ params }: AppPlanPageProps) {
  const { locale } = await params;
  return pageMeta("home", { locale, path: APP_PLAN_HREF, index: false });
}

export default async function AppPlanPage({ params }: AppPlanPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <ExtraMessages namespaces={["AppPlan", "AppTickets", "StudyPlan"]}>
      {/* The address is read on the phone, so the page itself is the same file for everyone. */}
      <Suspense>
        <AppPlan />
      </Suspense>
    </ExtraMessages>
  );
}
