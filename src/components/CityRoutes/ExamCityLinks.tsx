import { Link } from "@/i18n/navigation";
import { EXAM_CITIES, cityRouteHref, examCityName } from "@/CONSTS/cityRoutes";
import { cityLinkClass } from "./classes";

type Props = {
  locale: string;
  className?: string;
  /** Show only these city slugs (agency order kept). */
  only?: string[];
  /** Leave this city out (the page the links are on). */
  exclude?: string;
};

/**
 * Plain links to the exam cities' route pages (crawlable, unlike the city Select): all 10, a subset (`only`)
 * or all but the current page's city (`exclude`). Server component.
 */
export default function ExamCityLinks({ locale, className = "", only, exclude }: Props) {
  const cities = EXAM_CITIES.filter((c) => c.slug !== exclude && (!only || only.includes(c.slug)));
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {cities.map((c) => (
        <li key={c.slug}>
          <Link href={cityRouteHref(c.slug)} className={cityLinkClass}>
            {examCityName(c.slug, locale)}
          </Link>
        </li>
      ))}
    </ul>
  );
}
