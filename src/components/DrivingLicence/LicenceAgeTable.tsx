import { getTranslations } from "next-intl/server";
import {
  CATEGORY_A_WITH_A2_AGE,
  CATEGORY_A_WITH_A2_YEARS,
  LICENCE_MIN_AGES,
} from "@/CONSTS/drivingLicence";
import { guideCardClass, guideHeadingClass, guideTextClass } from "./classes";

/** Minimum age per licence category, as the agency lists it. */
export default async function LicenceAgeTable() {
  const t = await getTranslations("DrivingLicence");
  return (
    <section aria-labelledby="guide-age" className={guideCardClass}>
      <h2 id="guide-age" className={guideHeadingClass}>
        {t("ageTitle")}
      </h2>
      <p className={`mt-2 ${guideTextClass}`}>{t("ageIntro")}</p>
      <table className="mt-4 w-full text-left text-sm sm:text-body">
        <thead>
          <tr className="border-b border-line text-fg-subtle">
            <th scope="col" className="py-2 pr-4 font-semibold">
              {t("ageColCategory")}
            </th>
            <th scope="col" className="py-2 font-semibold">
              {t("ageColAge")}
            </th>
          </tr>
        </thead>
        <tbody>
          {LICENCE_MIN_AGES.map(({ category, age }) => (
            <tr key={category} className="border-b border-line last:border-0">
              <th scope="row" className="py-2 pr-4 font-semibold text-fg">
                {category}
              </th>
              <td className="py-2 text-fg-muted">{t("ageYears", { age })}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={`mt-3 ${guideTextClass}`}>
        {t("ageNoteA", {
          age: CATEGORY_A_WITH_A2_AGE,
          years: CATEGORY_A_WITH_A2_YEARS,
        })}
      </p>
    </section>
  );
}
