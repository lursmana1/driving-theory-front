import { getTranslations } from "next-intl/server";
import {
  CATEGORY_A_WITH_A2_AGE,
  CATEGORY_A_WITH_A2_YEARS,
  LICENCE_MIN_AGES,
} from "@/CONSTS/drivingLicence";
import { guideTextClass } from "./classes";
import GuideSection from "./GuideSection";

/** Most readers come for category B, so its tile is marked. */
const HIGHLIGHTED_CATEGORY = "B";

type Props = { id: string; title: string };

type TileProps = { category: string; ageLabel: string; isHighlighted: boolean };

function AgeTile({ category, ageLabel, isHighlighted }: TileProps) {
  const tileClass = isHighlighted
    ? "border-accent bg-accent-soft"
    : "border-line bg-surface-muted";
  return (
    <div
      className={`flex min-h-11 items-center justify-between gap-2 rounded-control border px-3 py-2 ${tileClass}`}
    >
      <dt className="text-base font-bold text-fg">{category}</dt>
      <dd className="text-sm text-fg-muted">{ageLabel}</dd>
    </div>
  );
}

/** Minimum age per licence category, as the agency lists it, as a compact grid. */
export default async function LicenceAgeGrid({ id, title }: Props) {
  const t = await getTranslations("DrivingLicence");
  return (
    <GuideSection id={id} title={title}>
      <p className={`mt-2 ${guideTextClass}`}>{t("ageIntro")}</p>
      <dl className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {LICENCE_MIN_AGES.map(({ category, age }) => (
          <AgeTile
            key={category}
            category={category}
            ageLabel={t("ageYears", { age })}
            isHighlighted={category === HIGHLIGHTED_CATEGORY}
          />
        ))}
      </dl>
      <p className={`mt-3 ${guideTextClass}`}>
        {t("ageNoteA", {
          age: CATEGORY_A_WITH_A2_AGE,
          years: CATEGORY_A_WITH_A2_YEARS,
        })}
      </p>
    </GuideSection>
  );
}
