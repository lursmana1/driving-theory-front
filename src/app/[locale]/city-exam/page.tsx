import { getTranslations, setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { LICENCE_REGISTRATION_HREF } from "@/CONSTS/drivingLicence";
import { guideInlineLinkClass } from "@/components/DrivingLicence/classes";
import { CITY_EXAM_CATEGORIES, resolveCityExamCategory } from "@/CONSTS/cityExam";
import CityExamCategorySwitcher from "@/components/CityExam/CityExamCategorySwitcher";
import CityExamQuestionList from "@/components/CityExam/CityExamQuestionList";
import { getCityExamData } from "@/data/cityExam";
import type { CityExamCategoryKey } from "@/lib/types/cityExam";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import type { SearchParamsRecord } from "@/lib/searchParams";
import { searchParamsToRecord } from "@/lib/searchParams";
import ExamCityLinks from "@/components/CityRoutes/ExamCityLinks";
import { CITY_ROUTES_HUB_HREF } from "@/CONSTS/cityRoutes";
import { Link } from "@/i18n/navigation";
import { AdSlot } from "@/components/AdSlot/AdSlot";

type CityExamPageProps = {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<SearchParamsRecord>;
};

export async function generateMetadata({ params, searchParams }: CityExamPageProps) {
  const { locale } = await params;
  if (hasLocale(routing.locales, locale)) {
    setRequestLocale(locale);
  }

  const sp = searchParams ? await searchParams : {};
  const query = searchParamsToRecord(sp);
  const cat = resolveCityExamCategory(query.cat);
  const t = await getTranslations({ locale, namespace: "Meta" });
  const titleKey =
    cat === "b"
      ? "cityExamTitle"
      : cat === "be"
        ? "cityExamTitleBe"
        : cat === "cd"
          ? "cityExamTitleCd"
          : "cityExamTitleCede";

  return buildMetadata({
    title: t(titleKey),
    // Each category has its own line, so the ?cat= pages are not duplicates.
    description: t(
      cat === "b"
        ? "cityExamDescription"
        : cat === "be"
          ? "cityExamDescriptionBe"
          : cat === "cd"
            ? "cityExamDescriptionCd"
            : "cityExamDescriptionCede",
    ),
    path: cat === "b" ? "/city-exam" : `/city-exam?cat=${cat}`,
    locale,
  });
}

export default async function CityExamPage({
  params,
  searchParams,
}: CityExamPageProps) {
  const { locale } = await params;
  const sp = searchParams ? await searchParams : {};
  const query = searchParamsToRecord(sp);
  const activeKey = resolveCityExamCategory(query.cat);
  const data = getCityExamData(locale);
  const [t, tGuide] = await Promise.all([
    getTranslations("CityExamPage"),
    getTranslations("DrivingLicence"),
  ]);

  const activeCategory =
    CITY_EXAM_CATEGORIES.find((c) => c.key === activeKey) ??
    CITY_EXAM_CATEGORIES[0];
  const section = data[activeCategory.dataKey];
  const questions = Object.entries(section.questions)
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(([id, item]) => ({ id, item }));

  const labels = Object.fromEntries(
    CITY_EXAM_CATEGORIES.map((c) => [c.key, t(c.labelKey)]),
  ) as Record<CityExamCategoryKey, string>;

  return (
    <div className="bg-surface-muted">
      <section className="section flex flex-col gap-6 py-6 sm:gap-8 sm:py-8">
        <header className="flex flex-col gap-3">
          <h1 className="font-georgian text-2xl font-bold text-fg sm:text-3xl">
            {t("title")}
          </h1>
          <p className="max-w-2xl text-body leading-7 text-fg-muted">
            {t("subtitle")}
          </p>
          <Link
            href={`${LICENCE_REGISTRATION_HREF}#city`}
            className={guideInlineLinkClass}
          >
            {tGuide("linkFromCity")}
          </Link>
        </header>

        <div id="routes" className="scroll-mt-20 rounded-card border border-line bg-surface px-4 py-5 sm:px-6 sm:py-6">
          <h2 className="font-georgian text-lg font-bold text-fg sm:text-xl">
            {t("routesTitle")}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-fg-muted">
            {t("routesText")}
          </p>
          <ExamCityLinks locale={locale} className="mt-4" />
          <Link
            href={CITY_ROUTES_HUB_HREF}
            className="hit-area mt-4 inline-block text-sm font-semibold text-accent hover:underline"
          >
            {t("routesAllLink")} →
          </Link>
        </div>

        <AdSlot slot="practical" />

        <CityExamCategorySwitcher activeKey={activeKey} labels={labels} />

        <div className="rounded-card border border-line bg-surface px-4 py-5 sm:px-6 sm:py-6">
          <h2 className="font-georgian text-lg font-bold text-fg sm:text-xl">
            {section.title}
          </h2>

          {section.rules ? (
            <div className="mt-4 space-y-2 rounded-control bg-surface-muted px-4 py-3 text-sm leading-6 text-fg-muted">
              <p>
                <span className="font-semibold text-fg">
                  {t("rulesFormat")}:{" "}
                </span>
                {section.rules.format}
              </p>
              <p>
                <span className="font-semibold text-fg">
                  {t("rulesPenalty")}:{" "}
                </span>
                {section.rules.penalty}
              </p>
            </div>
          ) : null}

          <p className="mt-5 text-sm text-fg-subtle">
            {t("questionCount", { count: questions.length })}
          </p>

          <div className="mt-2">
            <CityExamQuestionList
              questions={questions}
              verbalLabel={t("typeVerbal")}
              practicalLabel={t("typePractical")}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
