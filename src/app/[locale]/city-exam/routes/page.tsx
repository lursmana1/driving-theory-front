import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, buildMetadata, collectionPageJsonLd, faqJsonLd } from "@/lib/seo";
import {
  CITY_ROUTES_HUB_HREF,
  CITY_ROUTES_SOURCE_URL,
  EXAM_CITIES,
  cityRouteHref,
  examCityGenitive,
  examCityLocative,
  examCityName,
} from "@/CONSTS/cityRoutes";
import { formatRouteDate, getAllOfficialRoutes } from "@/data/cityRoutes/official";
import { CITY_ROUTE_GROUPS, cityCategories, newestRouteDate, routeUpdates } from "@/lib/cityRoutes";
import ExamCityLinks from "@/components/CityRoutes/ExamCityLinks";
import { infoCardClass } from "@/components/CityRoutes/classes";

type Props = { params: Promise<{ locale: string }> };

/** Everything the hub shows, from the official route data (no hand-written numbers). */
function hubData(locale: string) {
  const cities = getAllOfficialRoutes().map(([slug, routes]) => ({
    slug,
    routes,
    name: examCityName(slug, locale) ?? slug,
    gen: examCityGenitive(slug, locale) ?? slug,
    loc: examCityLocative(slug, locale) ?? slug,
    categories: cityCategories(routes),
    updated: routeUpdates(routes),
  }));
  const all = cities.flatMap((c) => c.routes);
  // The agency's main file is the oldest one; later files only replace some cities' maps (Gori).
  const firstFileDate = all.map((r) => r.source.date).sort()[0] ?? "";
  return {
    cities,
    total: all.length,
    year: newestRouteDate(all).slice(0, 4),
    mainDate: formatRouteDate(firstFileDate),
    groups: CITY_ROUTE_GROUPS.map((g) => ({
      key: g.key,
      slugs: cities.filter((c) => c.routes.some((r) => r.categories.includes(g.test))).map((c) => c.slug),
    })).filter((g) => g.slugs.length),
  };
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (hasLocale(routing.locales, locale)) setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "CityRoutesHub" });
  const data = hubData(locale);
  return buildMetadata({
    title: t("metaTitle", { year: data.year }),
    description: t("metaDescription", { total: data.total, cities: data.cities.map((c) => c.name).join(", ") }),
    path: CITY_ROUTES_HUB_HREF,
    locale,
  });
}

export default async function CityRoutesHubPage({ params }: Props) {
  const { locale } = await params;
  if (hasLocale(routing.locales, locale)) setRequestLocale(locale);
  const [t, tCity, tHeader] = await Promise.all([
    getTranslations("CityRoutesHub"),
    getTranslations("CityRoutes"),
    getTranslations("Header"),
  ]);
  const data = hubData(locale);
  const cityList = data.cities.map((c) => c.name).join(", ");

  const updatedNotes = data.cities
    .filter((c) => c.updated.updated.length > 0)
    .map((c) => t("a3Updated", { cityLoc: c.loc, date: formatRouteDate(c.updated.newest) }));
  const faq = [
    { question: t("q1"), answer: t("a1", { cities: cityList }) },
    { question: t("q2"), answer: t("a2") },
    { question: t("q3"), answer: [t("a3", { date: data.mainDate }), ...updatedNotes].join(" ") },
    { question: t("q4"), answer: t("a4") },
    { question: t("q5"), answer: t("a5") },
  ];

  return (
    <div className="bg-surface-muted">
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: tHeader("navHome"), href: "/" },
          { name: tCity("breadcrumb"), href: "/city-exam" },
          { name: t("breadcrumb"), href: CITY_ROUTES_HUB_HREF },
        ])}
      />
      <JsonLd
        data={collectionPageJsonLd({
          locale,
          title: t("title", { year: data.year }),
          description: t("metaDescription", { total: data.total, cities: cityList }),
          path: CITY_ROUTES_HUB_HREF,
          items: data.cities.map((c) => ({
            name: t("cityHeading", { city: c.name, cityGen: c.gen }),
            href: cityRouteHref(c.slug),
            image: c.routes[0].image,
          })),
        })}
      />
      <JsonLd data={faqJsonLd(locale, faq)} />

      <section className="section flex flex-col gap-6 py-6 sm:gap-8 sm:py-8">
        <header className="flex flex-col gap-2">
          <nav className="text-sm text-fg-muted">
            <Link href="/city-exam" className="hit-area hover:text-fg">
              {tCity("breadcrumb")}
            </Link>{" "}
            / {t("breadcrumb")}
          </nav>
          <h1 className="font-georgian text-2xl font-bold text-fg sm:text-3xl">{t("title", { year: data.year })}</h1>
          <p className="max-w-3xl text-body leading-7 text-fg-muted">{t("intro", { total: data.total })}</p>
        </header>

        <div className="flex flex-col gap-4">
          <h2 className="font-georgian text-lg font-bold text-fg sm:text-xl">{t("citiesTitle")}</h2>
          {/* Phones: compact rows (small map left, text right); wider screens: a card grid. */}
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-5">
            {data.cities.map((c, i) => {
              const first = c.routes[0];
              return (
                <li key={c.slug}>
                  <Link
                    href={cityRouteHref(c.slug)}
                    className="group flex h-full overflow-hidden rounded-card border border-line bg-surface shadow-card hover:border-accent sm:flex-col"
                  >
                    {/* The official map is white; it keeps its light tile in the dark theme too. */}
                    <div className="relative aspect-4/3 w-28 shrink-0 bg-plate sm:aspect-video sm:w-full">
                      <Image
                        src={first.image}
                        width={first.width}
                        height={first.height}
                        alt={t("mapAlt", { city: c.name, no: first.no })}
                        sizes="(min-width: 1280px) 260px, (min-width: 640px) 50vw, 112px"
                        priority={i < 3}
                        className="absolute inset-0 h-full w-full object-contain"
                      />
                    </div>
                    <div className="flex min-w-0 flex-col justify-center gap-1 p-3 sm:p-4">
                      <h3 className="font-georgian text-base font-bold text-fg group-hover:text-accent">
                        {t("cityHeading", { city: c.name, cityGen: c.gen })}
                      </h3>
                      <span className="text-sm text-fg-muted">
                        {t("routeCount", { count: c.routes.length })} · {c.categories.join(", ")}
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className={`${infoCardClass} flex flex-col gap-5`}>
          <h2 className="font-georgian text-lg font-bold text-fg sm:text-xl">{t("byCategoryTitle")}</h2>
          {data.groups.map((g) => {
            const everywhere = g.slugs.length === EXAM_CITIES.length;
            return (
              <div key={g.key} className="flex flex-col gap-2">
                <h3 className="text-base font-bold text-fg">{t(`group_${g.key}`)}</h3>
                <p className="text-sm leading-6 text-fg-muted">{everywhere ? t("groupAll") : t("groupSome")}</p>
                {everywhere ? null : <ExamCityLinks locale={locale} only={g.slugs} />}
              </div>
            );
          })}
        </div>

        <div className={infoCardClass}>
          <h2 className="font-georgian text-lg font-bold text-fg sm:text-xl">{t("faqTitle")}</h2>
          <dl className="mt-4 flex flex-col gap-4">
            {faq.map((item) => (
              <div key={item.question}>
                <dt className="font-semibold text-fg">{item.question}</dt>
                <dd className="mt-1 text-sm leading-6 text-fg-muted">{item.answer}</dd>
              </div>
            ))}
          </dl>
          <Link
            href="/city-exam"
            className="mt-5 inline-block rounded-control-sm bg-accent px-4 py-2 text-sm font-semibold text-on-accent"
          >
            {t("questionsLink")}
          </Link>
        </div>

        <p className="text-xs leading-5 text-fg-subtle">
          {tCity("source")}{" "}
          <a href={CITY_ROUTES_SOURCE_URL} target="_blank" rel="noopener noreferrer" className="hit-area underline hover:text-fg">
            sa.gov.ge
          </a>
        </p>
      </section>
    </div>
  );
}
