import { getTranslations, setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { buildMetadata } from "@/lib/seo";
import { DEFAULT_CATEGORY_ID } from "@/CONSTS/categories";
import { CITY_ROUTES_HUB_HREF } from "@/CONSTS/cityRoutes";
import {
  AGENCY_HOTLINE,
  AGENCY_PHONE_ABROAD,
  DRIVING_LICENCE_HREF,
  EXAM_BOOKING_URLS,
  LICENCE_DEADLINES,
  LICENCE_FACTS_CHECKED,
  LICENCE_FEES_GEL,
  LICENCE_REGISTRATION_HREF,
} from "@/CONSTS/drivingLicence";
import { examCityList, factsYear } from "@/utills/helpers/drivingLicence";
import GuideShell from "@/components/DrivingLicence/GuideShell";
import GuideFaq from "@/components/DrivingLicence/GuideFaq";
import GuideSteps from "@/components/DrivingLicence/GuideSteps";
import AgencyLink from "@/components/DrivingLicence/AgencyLink";
import {
  guideCardClass,
  guideHeadingClass,
  guideLinkChipClass,
  guideListClass,
  guideTextClass,
} from "@/components/DrivingLicence/classes";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (hasLocale(routing.locales, locale)) setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "DrivingLicence" });
  return buildMetadata({
    title: t("regMetaTitle", { year: factsYear(LICENCE_FACTS_CHECKED) }),
    description: t("regMetaDescription"),
    path: LICENCE_REGISTRATION_HREF,
    locale,
  });
}

/** "Exam registration": booking the theory and city exams on the agency's site, cancelling, no-shows. Server only. */
export default async function LicenceRegistrationPage({ params }: Props) {
  const { locale } = await params;
  if (hasLocale(routing.locales, locale)) setRequestLocale(locale);
  const [t, tHeader] = await Promise.all([
    getTranslations("DrivingLicence"),
    getTranslations("Header"),
  ]);

  const fees = LICENCE_FEES_GEL;
  const d = LICENCE_DEADLINES;
  const theorySteps = [
    t("theoryStep1"),
    t("theoryStep2"),
    t("theoryStep3"),
    t("theoryStep4"),
    t("theoryStep5", { fee: fees.theoryFirst }),
  ];
  const citySteps = [
    t("cityStep1"),
    t("cityStep2"),
    t("cityStep3"),
    t("cityStep4", { fee: fees.cityExit }),
  ];
  const cancelRules = [
    t("cancelFree", { hours: d.freeCancelHours }),
    t("cancelTheory", { days: d.theoryNoShowWaitDays }),
    t("cancelCity", {
      rebook: d.cityNoShowRebookDays,
      ban: d.cityNoShowBanDays,
    }),
    t("cancelLate", {
      hours: d.freeCancelHours,
      hotline: AGENCY_HOTLINE,
      ban: d.cityNoShowBanDays,
    }),
  ];
  const faq = [
    {
      question: t("regQ1"),
      answer: t("regA1", { cities: examCityList(locale) }),
    },
    { question: t("regQ2"), answer: t("regA2") },
    {
      question: t("regQ3"),
      answer: t("regA3", {
        first: fees.theoryFirst,
        retake: fees.theoryRetake,
        city: fees.cityExit,
      }),
    },
    {
      question: t("regQ4"),
      answer: t("regA4", {
        hotline: AGENCY_HOTLINE,
        abroad: AGENCY_PHONE_ABROAD,
      }),
    },
  ];

  return (
    <GuideShell
      locale={locale}
      crumbs={[
        { name: tHeader("navHome"), href: "/" },
        { name: t("breadcrumb"), href: DRIVING_LICENCE_HREF },
        { name: t("regBreadcrumb"), href: LICENCE_REGISTRATION_HREF },
      ]}
      title={t("regTitle")}
      intro={t("regIntro")}
    >
      <section aria-labelledby="reg-theory" className={guideCardClass}>
        <h2 id="reg-theory" className={guideHeadingClass}>
          {t("theoryTitle")}
        </h2>
        <GuideSteps steps={theorySteps} />
        <p className={`mt-4 ${guideTextClass}`}>
          {t("theoryAfter", { minutes: d.theoryArriveMinutes })}
        </p>
        <div className="mt-4">
          <AgencyLink
            href={EXAM_BOOKING_URLS.theory}
            label={t("theoryButton")}
          />
        </div>
      </section>

      <section aria-labelledby="reg-yard" className={guideCardClass}>
        <h2 id="reg-yard" className={guideHeadingClass}>
          {t("yardTitle")}
        </h2>
        <p className={`mt-2 ${guideTextClass}`}>
          {t("yardText", {
            days: d.yardAfterTheoryDays,
            interval: d.yardFreeRetakeEveryDays,
            hotline: AGENCY_HOTLINE,
          })}
        </p>
      </section>

      <section aria-labelledby="reg-city" className={guideCardClass}>
        <h2 id="reg-city" className={guideHeadingClass}>
          {t("cityTitle")}
        </h2>
        <p className={`mt-2 ${guideTextClass}`}>
          {t("cityIntro", {
            days: d.cityAfterYardDays,
            first: d.cityFirstAfterYardDays,
            every: d.cityRetakeEveryDays,
          })}
        </p>
        <GuideSteps steps={citySteps} />
        <p className={`mt-4 ${guideTextClass}`}>
          {t("cityAfter", { minutes: d.cityArriveMinutes })}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <AgencyLink href={EXAM_BOOKING_URLS.city} label={t("cityButton")} />
          <Link href="/city-exam" className={guideLinkChipClass}>
            {t("cityQuestionsLink")}
          </Link>
          <Link href={CITY_ROUTES_HUB_HREF} className={guideLinkChipClass}>
            {t("stepCityLink")}
          </Link>
        </div>
      </section>

      <section aria-labelledby="reg-cancel" className={guideCardClass}>
        <h2 id="reg-cancel" className={guideHeadingClass}>
          {t("cancelTitle")}
        </h2>
        <ul className={guideListClass}>
          {cancelRules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
        <div className="mt-4">
          <AgencyLink
            href={EXAM_BOOKING_URLS.cancel}
            label={t("cancelButton")}
          />
        </div>
      </section>

      <GuideFaq locale={locale} title={t("faqTitle")} items={faq} />

      <section aria-labelledby="reg-prepare" className={guideCardClass}>
        <h2 id="reg-prepare" className={guideHeadingClass}>
          {t("prepareTitle")}
        </h2>
        <p className={`mt-2 ${guideTextClass}`}>{t("prepareText")}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/plan" className={guideLinkChipClass}>
            {t("preparePlan")}
          </Link>
          <Link
            href={`/tickets/${DEFAULT_CATEGORY_ID}`}
            className={guideLinkChipClass}
          >
            {t("prepareTickets")}
          </Link>
          <Link href={DRIVING_LICENCE_HREF} className={guideLinkChipClass}>
            {t("breadcrumb")}
          </Link>
        </div>
      </section>
    </GuideShell>
  );
}
