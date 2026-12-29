import { setRequestLocale } from "next-intl/server";
import AppHome from "@/components/AppHome/AppHome";
import { pageMeta } from "@/lib/pageMeta";
import { APP_HOME_HREF } from "@/utills/helpers/appMode";

type AppPageProps = { params: Promise<{ locale: string }> };

/** Not for search engines: the website's front page is `/`. */
export async function generateMetadata({ params }: AppPageProps) {
  const { locale } = await params;
  return pageMeta("home", { locale, path: APP_HOME_HREF, index: false });
}

export default async function AppPage({ params }: AppPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <AppHome />;
}
