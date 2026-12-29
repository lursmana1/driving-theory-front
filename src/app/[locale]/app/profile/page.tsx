import { getTranslations, setRequestLocale } from "next-intl/server";
import AppProfile from "@/components/AppProfile/AppProfile";
import { pageMeta } from "@/lib/pageMeta";
import { APP_PROFILE_HREF } from "@/utills/helpers/appMode";

type AppProfilePageProps = { params: Promise<{ locale: string }> };

/** Not for search engines: only the installed app opens it. */
export async function generateMetadata({ params }: AppProfilePageProps) {
  const { locale } = await params;
  return pageMeta("home", { locale, path: APP_PROFILE_HREF, index: false });
}

export default async function AppProfilePage({ params }: AppProfilePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Privacy");
  return <AppProfile privacyLabel={t("title")} />;
}
