import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import { LICENCE_FACTS_CHECKED } from "@/CONSTS/drivingLicence";
import { formatDate } from "@/utills/helpers/formatDate";
import GuideToc, { type GuideTocItem } from "./GuideToc";
import GuideFacts, { type GuideFact } from "./GuideFacts";

type Crumb = { name: string; href: string };

type Props = {
  locale: string;
  /** Home first, this page last; the last one is shown as plain text. */
  crumbs: Crumb[];
  title: string;
  intro: string;
  /** The most searched answers, shown as tiles under the intro. */
  facts: GuideFact[];
  /** The page's sections in render order, for the contents box. */
  toc: GuideTocItem[];
  children: ReactNode;
};

const agencyLink = (chunks: ReactNode) => (
  <a
    href="https://www.sa.gov.ge"
    target="_blank"
    rel="noopener noreferrer"
    className="hit-area underline hover:text-fg"
  >
    {chunks}
  </a>
);

/** Frame of a driving-licence guide page: breadcrumb (+ JSON-LD), h1, intro, key facts, contents, the blocks and the source line. */
export default async function GuideShell({
  locale,
  crumbs,
  title,
  intro,
  facts,
  toc,
  children,
}: Props) {
  const t = await getTranslations("DrivingLicence");
  const parents = crumbs.slice(0, -1);
  const current = crumbs[crumbs.length - 1];
  const checkedOn = formatDate(LICENCE_FACTS_CHECKED, locale, "D MMMM YYYY");

  return (
    <div className="bg-surface-muted">
      <JsonLd data={breadcrumbJsonLd(locale, crumbs)} />
      <main className="section flex max-w-5xl flex-col gap-5 py-6 sm:gap-6 sm:py-10">
        <header className="flex max-w-3xl flex-col gap-2">
          <nav className="text-sm text-fg-muted">
            {parents.map((crumb) => (
              <span key={crumb.href}>
                <Link href={crumb.href} className="hit-area hover:text-fg">
                  {crumb.name}
                </Link>{" "}
                /{" "}
              </span>
            ))}
            {current.name}
          </nav>
          <h1 className="font-georgian text-2xl font-bold text-fg sm:text-3xl">
            {title}
          </h1>
          <p className="text-body leading-7 text-fg-muted">{intro}</p>
        </header>
        <GuideFacts facts={facts} />
        {/* Desktop: contents pinned in a side column; phones: a box above the sections. */}
        <div className="flex flex-col gap-5 sm:gap-6 lg:grid lg:grid-cols-4 lg:items-start lg:gap-8">
          <aside className="lg:sticky lg:top-20">
            <GuideToc label={t("tocTitle")} items={toc} />
          </aside>
          <div className="flex min-w-0 flex-col gap-5 sm:gap-6 lg:col-span-3">
            {children}
            <p className="text-xs leading-5 text-fg-subtle">
              {t.rich("source", { date: checkedOn, link: agencyLink })}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
