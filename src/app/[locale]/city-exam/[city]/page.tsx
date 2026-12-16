import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, buildMetadata, collectionPageJsonLd } from "@/lib/seo";
import {
  CITY_ROUTES_HUB_HREF,
  CITY_ROUTES_SOURCE_URL,
  EXAM_CITIES,
  cityRouteHref,
  examCityGenitive,
  examCityLocative,
  examCityName,
} from "@/CONSTS/cityRoutes";
import { formatRouteDate, getAllOfficialRoutes, getOfficialRoutes } from "@/data/cityRoutes/official";
import { AdSlot } from "@/components/AdSlot/AdSlot";
import {
  cityCategories,
  cityRouteGroups,
  hasHeavyRoutes,
  joinWithAnd,
  newestRouteDate,
  routeGroupKeys,
  routeUpdates,
  routesByCategory,
} from "@/lib/cityRoutes";
import CityRoutesViewer from "@/components/CityRoutes/CityRoutesViewer";
import CityRoutesInfo from "@/components/CityRoutes/CityRoutesInfo";
import ExamCityLinks from "@/components/CityRoutes/ExamCityLinks";
import type { ViewerLabels, ViewerRoute } from "@/components/CityRoutes/types";
import type { OfficialRoute } from "@/data/cityRoutes/official";
import { cityNote } from "@/data/cityRoutes/cityNotes";
import { routeStreetLine } from "@/data/cityRoutes/routeStreets";

type Props = { params: Promise<{ locale: string; city: string }> };

export function generateStaticParams() {
  return EXAM_CITIES.map(({ slug }) => ({ city: slug }));
}

/** City name forms for the copy: plain name, Georgian genitive („რუსთავის“) and locative („რუსთავში“). */
function cityNames(city: string, locale: string) {
  const name = examCityName(city, locale);
  return name
    ? {
        city: name,
        cityGen: examCityGenitive(city, locale) ?? name,
        cityLoc: examCityLocative(city, locale) ?? name,
      }
    : null;
}

/** Facts for the title, description and intro: count, newest map year/date, categories, route numbers per category. */
function cityFacts(routes: OfficialRoute[]) {
  const newest = newestRouteDate(routes);
  return {
    count: routes.length,
    year: newest.slice(0, 4),
    date: formatRouteDate(newest),
    categories: cityCategories(routes),
    groups: routesByCategory(routes)
      .map((row) => `${row.label}: ${row.numbers}`)
      .join("; "),
  };
}

export async function generateMetadata({ params }: Props) {
  const { locale, city } = await params;
  if (hasLocale(routing.locales, locale)) setRequestLocale(locale);
  const names = cityNames(city, locale);
  const routes = getOfficialRoutes(city);
  if (!names || !routes) return {};
  const t = await getTranslations({ locale, namespace: "CityRoutes" });
  const facts = cityFacts(routes);
  return buildMetadata({
    title: t("metaTitle", { ...names, count: facts.count, year: facts.year }),
    description: t("metaDescription", { ...names, ...facts, categories: facts.categories.join(", ") }),
    path: cityRouteHref(city),
    locale,
  });
}

const LABEL_KEYS = [
  "pickCity",
  "pickCategory",
  "pickRoute",
  "loading",
  "prev",
  "next",
  "enlarge",
  "close",
  "realSize",
  "fitScreen",
  "legendRoute",
  "legendDirection",
  "legendStart",
] as const;

export default async function CityRoutesPage({ params }: Props) {
  const { locale, city } = await params;
  if (hasLocale(routing.locales, locale)) setRequestLocale(locale);
  const names = cityNames(city, locale);
  const routes = getOfficialRoutes(city);
  if (!names || !routes) notFound();

  const [t, tHub, tHeader] = await Promise.all([
    getTranslations("CityRoutes"),
    getTranslations("CityRoutesHub"),
    getTranslations("Header"),
  ]);
  const path = cityRouteHref(city);
  const { oldest, newest, updated } = routeUpdates(routes);
  const facts = cityFacts(routes);
  const note = cityNote(city, locale);
  const description = t("metaDescription", { ...names, ...facts, categories: facts.categories.join(", ") });
  // B-only cities point to the cities that do have truck / bus routes.
  const heavyCities = hasHeavyRoutes(routes)
    ? []
    : getAllOfficialRoutes()
        .filter(([, r]) => hasHeavyRoutes(r))
        .map(([slug]) => slug);

  const viewerRoutes: ViewerRoute[] = routes.map((r) => {
    const categories = r.categories.join(", ");
    const streets = routeStreetLine(city, r.no, locale);
    return {
      no: r.no,
      title: t("route", { no: r.no }),
      heading: t("routeHeading", { ...names, no: r.no }),
      categories,
      groups: routeGroupKeys(r),
      image: r.image,
      width: r.width,
      height: r.height,
      alt: t("mapAlt", { ...names, no: r.no, categories }),
      source: t("mapSource", { date: formatRouteDate(r.source.date) }),
      streets: streets && t("routeStreets", { streets }),
      badge:
        updated.includes(r) && r.source.inForce
          ? t("updatedBadge", { date: formatRouteDate(r.source.inForce) })
          : undefined,
    };
  });

  const labels = {
    ...Object.fromEntries(LABEL_KEYS.map((key) => [key, t(key)])),
    openFile: t("openFull"),
  } as ViewerLabels;

  return (
    <div className="bg-surface-muted">
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: tHeader("navHome"), href: "/" },
          { name: t("breadcrumb"), href: "/city-exam" },
          { name: tHub("breadcrumb"), href: CITY_ROUTES_HUB_HREF },
          { name: names.city, href: path },
        ])}
      />
      <JsonLd
        data={collectionPageJsonLd({
          locale,
          title: t("title", names),
          description,
          path,
          items: viewerRoutes.map((r) => ({
            name: r.alt,
            href: `${path}#route-${r.no}`,
            image: r.image,
            description: r.streets,
          })),
        })}
      />

      <section className="section flex flex-col gap-5 py-6 sm:gap-6 sm:py-8">
        <div className="flex flex-col gap-2">
          <nav className="text-sm text-fg-muted">
            <Link href={CITY_ROUTES_HUB_HREF} className="hit-area hover:text-fg">
              {tHub("breadcrumb")}
            </Link>{" "}
            / {names.city}
          </nav>
          <h1 className="font-georgian text-2xl font-bold text-fg sm:text-3xl">{t("title", names)}</h1>
          <p className="max-w-3xl text-body leading-7 text-fg-muted">
            {t("intro", { ...names, ...facts, categories: joinWithAnd(facts.categories, t("and")) })}
          </p>
          {note ? <p className="max-w-3xl text-body leading-7 text-fg-muted">{note}</p> : null}
        </div>

        {updated.length > 0 ? (
          <p className="rounded-card border border-line bg-warning-soft px-4 py-3 text-sm leading-6 text-fg">
            {t("partlyUpdated", {
              date: formatRouteDate(newest),
              numbers: updated.map((r) => `№${r.no}`).join(", "),
              oldDate: formatRouteDate(oldest),
            })}
          </p>
        ) : null}

        <AdSlot slot="city" city={city} className="max-w-3xl" />

        <CityRoutesViewer
          city={city}
          groups={cityRouteGroups(routes)}
          cities={EXAM_CITIES.map((c) => ({
            slug: c.slug,
            name: examCityName(c.slug, locale) ?? c.name.ka,
            href: cityRouteHref(c.slug),
          }))}
          routes={viewerRoutes}
          labels={labels}
        />

        <CityRoutesInfo
          byCategory={routesByCategory(routes)}
          categoryNote={
            heavyCities.length > 0 ? (
              <div className="mt-4 flex flex-col gap-3 border-t border-line pt-4">
                <p className="text-sm leading-6 text-fg-muted">{t("noHeavy", names)}</p>
                <ExamCityLinks locale={locale} only={heavyCities} />
              </div>
            ) : null
          }
        />

        <nav aria-labelledby="other-cities" className="flex flex-col gap-3">
          <h2 id="other-cities" className="text-lg font-bold text-fg">
            {t("otherCities")}
          </h2>
          <ExamCityLinks locale={locale} exclude={city} />
          <Link href={CITY_ROUTES_HUB_HREF} className="hit-area text-sm font-semibold text-accent hover:underline">
            {t("hubLink")} →
          </Link>
        </nav>

        <p className="text-xs leading-5 text-fg-subtle">
          {t("source")}{" "}
          <a href={CITY_ROUTES_SOURCE_URL} target="_blank" rel="noopener noreferrer" className="hit-area underline hover:text-fg">
            sa.gov.ge
          </a>
        </p>
      </section>
    </div>
  );
}
