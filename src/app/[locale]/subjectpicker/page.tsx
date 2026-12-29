import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { getCategoriesServer } from "@/api/categoriesServer";
import { licenseCategories, resolveCategoryId } from "@/CONSTS/categories";
import CategoryPickerBar from "@/components/categoryComponents/CategoryPickerBar/CategoryPickerBar";
import StatsRefreshListener from "@/components/SubjectPicker/StatsRefreshListener";
import SubjectPickerContent from "@/components/SubjectPicker/SubjectPickerContent";
import SubjectPickerSkeleton from "@/components/SubjectPicker/SubjectPickerSkeleton";
import {
  searchParamsToRecord,
  type SearchParamsRecord,
} from "@/lib/searchParams";
import { pageMeta } from "@/lib/pageMeta";
import GuestAuthBanner from "@/components/GuestAuth/GuestAuthBanner";
import { AdSlot } from "@/components/AdSlot/AdSlot";

type SubjectPickerPageProps = {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<SearchParamsRecord>;
};

/** Same chip names and order as /tickets and /plan („B, B1“, A first). */
function withLocalNames(
  categories: Awaited<ReturnType<typeof getCategoriesServer>>,
) {
  const order = new Map(licenseCategories.map((c, i) => [c.id, i]));
  const rank = (id: number) => order.get(id) ?? licenseCategories.length;
  return categories
    .map((c) => {
      const local = licenseCategories.find((l) => l.id === c.id);
      return local ? { ...c, name: local.name } : c;
    })
    .sort((a, b) => rank(a.id) - rank(b.id));
}

export async function generateMetadata({ params }: SubjectPickerPageProps) {
  const { locale } = await params;
  return pageMeta("subjectpicker", { locale });
}

export default async function SubjectPickerPage({
  params,
  searchParams,
}: SubjectPickerPageProps) {
  const { locale } = await params;
  const sp = searchParams ? await searchParams : {};
  const queryParams = searchParamsToRecord(sp);
  const categoryId = resolveCategoryId(
    queryParams.category ? Number(queryParams.category) : undefined,
  );

  let categories: Awaited<ReturnType<typeof getCategoriesServer>> = [];
  let categoriesError = false;

  try {
    categories = withLocalNames(await getCategoriesServer());
  } catch {
    categoriesError = true;
  }

  const t = await getTranslations("SubjectPicker");
  if (categoriesError) {
    return (
      <div className="section py-16 text-center text-fg-subtle">
        {t("loadError")}
      </div>
    );
  }

  return (
    <div className="section flex flex-col gap-5 bg-surface-muted pt-6 pb-28 installed:animate-app-page installed:pt-4 sm:gap-6 sm:pt-8 md:pb-8">
      {/* pb-28 on phones: room for the fixed start bar, at the page end (not between the card and the banner). */}
      <StatsRefreshListener />
      <header className="space-y-1">
        <h1 className="text-2xl font-bold text-fg sm:text-3xl">
          {t("heading")}
        </h1>
        <p className="text-sm text-fg-muted installed:hidden sm:text-base">
          {t("intro")}
        </p>
      </header>
      <CategoryPickerBar
        categories={categories}
        activeCategoryId={categoryId}
        pathname="/subjectpicker"
        searchParams={queryParams}
      />
      <Suspense key={categoryId} fallback={<SubjectPickerSkeleton />}>
        <SubjectPickerContent categoryId={categoryId} locale={locale} />
      </Suspense>
      <AdSlot slot="picker" />
      {/* Last on the page: it appears only after /auth/me answers, so at the top it pushed the page down (CLS). */}
      <GuestAuthBanner />
    </div>
  );
}
