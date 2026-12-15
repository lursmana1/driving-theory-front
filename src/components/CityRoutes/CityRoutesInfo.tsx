import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { infoCardClass } from "./classes";

type Props = {
  /** "B, BE: №1–№4" rows, from `routesByCategory` */
  byCategory: { label: string; numbers: string }[];
  /** Extra line under the rows (B-only cities: where the C / D routes are). */
  categoryNote?: ReactNode;
};

/** Text under the map: routes by category and where to prepare. Server component. */
export default async function CityRoutesInfo({ byCategory, categoryNote }: Props) {
  const t = await getTranslations("CityRoutes");
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className={infoCardClass}>
        <h2 className="text-lg font-bold text-fg">{t("byCategoryTitle")}</h2>
        <dl className="mt-3 flex flex-col gap-2 text-sm leading-6">
          {byCategory.map((row) => (
            <div key={row.label} className="flex flex-wrap gap-x-2">
              <dt className="font-semibold text-fg">{row.label}:</dt>
              <dd className="text-fg-muted">{row.numbers}</dd>
            </div>
          ))}
        </dl>
        {categoryNote}
      </div>

      <div className={`${infoCardClass} flex flex-col gap-3`}>
        <h2 className="text-lg font-bold text-fg">{t("prepTitle")}</h2>
        <Link
          href="/city-exam"
          className="rounded-control-sm bg-accent px-4 py-2 text-center text-sm font-semibold text-on-accent"
        >
          {t("questionsLink")}
        </Link>
        <Link
          href="/yard-exam"
          className="rounded-control-sm border border-line px-4 py-2 text-center text-sm font-semibold text-fg hover:border-accent"
        >
          {t("yardLink")}
        </Link>
        <p className="text-sm leading-6 text-fg-muted">
          <span className="font-semibold text-fg">{t("tbilisiTitle")}</span> {t("tbilisiText")}
        </p>
      </div>
    </div>
  );
}
