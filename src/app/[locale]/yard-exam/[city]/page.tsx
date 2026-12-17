import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { EXAM_YARDS, YARD_ORDER_CHECKED } from "@/data/yardExam/yards";
import { formatRouteDate } from "@/data/cityRoutes/official";
import { cityRouteHref } from "@/CONSTS/cityRoutes";
import { LICENCE_DEADLINES, YARD_EXAM_SCORE } from "@/CONSTS/drivingLicence";
import {
  YARD_EXAM_HREF,
  examYardHref,
  examYardNames,
  getExamYard,
  getYardMap,
  yardHasCityRoutes,
} from "@/utills/helpers/examYards";
import YardOrderSteps, {
  type YardOrderStepData,
} from "@/components/YardExam/YardOrderSteps";
import YardCityLinks from "@/components/YardExam/YardCityLinks";
import YardMap from "@/components/YardExam/YardMap";
import { AdSlot } from "@/components/AdSlot/AdSlot";

type Props = { params: Promise<{ locale: string; city: string }> };

const sectionTitleClass = "font-georgian text-lg font-bold text-fg sm:text-xl";
const textLinkClass = "hit-area font-semibold text-accent hover:underline";

export function generateStaticParams() {
  return EXAM_YARDS.map(({ slug }) => ({ city: slug }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, city } = await params;
  if (hasLocale(routing.locales, locale)) setRequestLocale(locale);
  const yard = getExamYard(city);
  if (!yard) return {};
  const t = await getTranslations({ locale, namespace: "YardCity" });
  const names = examYardNames(yard, locale);
  const order = yard.order.map((id) => t(`elements.${id}`)).join(" → ");
  return buildMetadata({
    title: t("metaTitle", names),
    description: t("metaDescription", { ...names, order }),
    path: examYardHref(yard.slug),
    locale,
  });
}

/** One exam yard: the usual order of its six elements, the score rules in short, and links onward. */
export default async function YardCityPage({ params }: Props) {
  const { locale, city } = await params;
  if (hasLocale(routing.locales, locale)) setRequestLocale(locale);
  const yard = getExamYard(city);
  if (!yard) notFound();

  const [t, tHeader] = await Promise.all([
    getTranslations("YardCity"),
    getTranslations("Header"),
  ]);
  const names = examYardNames(yard, locale);
  const steps: YardOrderStepData[] = yard.order.map((id) => ({
    id,
    label: t(`elements.${id}`),
  }));
  const map = getYardMap(yard.slug);

  return (
    <div className="bg-surface-muted">
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: tHeader("navHome"), href: "/" },
          { name: t("breadcrumb"), href: YARD_EXAM_HREF },
          { name: names.city, href: examYardHref(yard.slug) },
        ])}
      />

      <section className="section flex flex-col gap-6 py-6 sm:gap-8 sm:py-8">
        <header className="flex flex-col gap-2">
          <nav className="text-sm text-fg-muted">
            <Link href={YARD_EXAM_HREF} className="hit-area hover:text-fg">
              {t("breadcrumb")}
            </Link>{" "}
            / {names.city}
          </nav>
          <h1 className="font-georgian text-2xl font-bold text-fg sm:text-3xl">
            {t("title", names)}
          </h1>
          <p className="max-w-3xl text-body leading-7 text-fg-muted">
            {t("intro", { ...names, ...YARD_EXAM_SCORE })}
          </p>
        </header>

        <AdSlot slot="city" city={yard.slug} className="max-w-3xl" />

        <section aria-labelledby="yard-order" className="flex flex-col gap-4">
          <h2 id="yard-order" className={sectionTitleClass}>
            {t("orderTitle")}
          </h2>
          {map && (
            <YardMap
              map={map}
              steps={steps}
              title={t("mapTitle", names)}
              startLabel={t("mapStart")}
            />
          )}
          <YardOrderSteps steps={steps} rulesLabel={t("elementRules")} />
          <p className="max-w-3xl text-sm leading-6 text-fg-muted">
            {t("orderNote", { date: formatRouteDate(YARD_ORDER_CHECKED) })}
          </p>
        </section>

        <section
          aria-labelledby="yard-rules"
          className="flex flex-col gap-3 rounded-card border border-line bg-surface p-5"
        >
          <h2 id="yard-rules" className={sectionTitleClass}>
            {t("rulesTitle")}
          </h2>
          <ul className="flex list-disc flex-col gap-2 pl-5 text-body leading-7 text-fg-muted">
            <li>{t("ruleScore", YARD_EXAM_SCORE)}</li>
            <li>
              {t("ruleWindow", {
                days: LICENCE_DEADLINES.yardAfterTheoryDays,
                freeDays: LICENCE_DEADLINES.yardFreeRetakeEveryDays,
              })}
            </li>
            <li>
              {t("ruleInstant")}{" "}
              <Link
                href={`${YARD_EXAM_HREF}#disqualification`}
                className={textLinkClass}
              >
                {t("ruleInstantLink")}
              </Link>
            </li>
          </ul>
          <Link
            href={YARD_EXAM_HREF}
            className={`${textLinkClass} self-start text-sm`}
          >
            {t("allRules")} →
          </Link>
        </section>

        {yardHasCityRoutes(yard.slug) && (
          <section aria-labelledby="yard-next" className="flex flex-col gap-2">
            <h2 id="yard-next" className={sectionTitleClass}>
              {t("routesTitle")}
            </h2>
            <Link
              href={cityRouteHref(yard.slug)}
              className={`${textLinkClass} self-start`}
            >
              {t("routesLink", names)} →
            </Link>
          </section>
        )}

        <nav aria-labelledby="yard-other" className="flex flex-col gap-3">
          <h2 id="yard-other" className={sectionTitleClass}>
            {t("otherTitle")}
          </h2>
          <YardCityLinks locale={locale} exclude={yard.slug} />
        </nav>
      </section>
    </div>
  );
}
