import { setRequestLocale } from "next-intl/server";
import AppExamStart from "@/components/AppExam/AppExamStart";
import { ExtraMessages } from "@/i18n/ExtraMessages";
import { pageMeta } from "@/lib/pageMeta";
import { APP_EXAM_HREF } from "@/utills/helpers/appMode";

type AppExamPageProps = { params: Promise<{ locale: string }> };

/** Not for search engines: the website starts an exam at `/subjectpicker`. */
export async function generateMetadata({ params }: AppExamPageProps) {
  const { locale } = await params;
  return pageMeta("home", { locale, path: APP_EXAM_HREF, index: false });
}

export default async function AppExamStartPage({ params }: AppExamPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <ExtraMessages namespaces={["AppExam", "AppTickets"]}>
      <AppExamStart />
    </ExtraMessages>
  );
}
