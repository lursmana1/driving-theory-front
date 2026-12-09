import { Link } from "@/i18n/navigation";
import { EXAM_YARDS } from "@/data/yardExam/yards";
import { examYardHref, examYardNames } from "@/utills/helpers/examYards";
import { cityLinkClass } from "@/components/CityRoutes/classes";

type Props = {
  locale: string;
  /** Leave this yard out (the page the links are on). */
  exclude?: string;
};

/** Plain, crawlable links to every exam yard's page. Server component. */
export default function YardCityLinks({ locale, exclude }: Props) {
  const yards = EXAM_YARDS.filter((yard) => yard.slug !== exclude);
  return (
    <ul className="flex flex-wrap gap-2">
      {yards.map((yard) => (
        <li key={yard.slug}>
          <Link href={examYardHref(yard.slug)} className={cityLinkClass}>
            {examYardNames(yard, locale).city}
          </Link>
        </li>
      ))}
    </ul>
  );
}
