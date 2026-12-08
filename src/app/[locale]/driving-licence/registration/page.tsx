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
  CITY_EXAM_UNSCHEDULED_GEL,
  DRIVING_LICENCE_HREF,
  EXAM_BOOKING_URLS,
  LICENCE_DEADLINES,
  LICENCE_FACTS_CHECKED,
  LICENCE_FEES_GEL,
  LICENCE_REGISTRATION_HREF,
  YARD_EXAM_PRACTICE,
} from "@/CONSTS/drivingLicence";
import { examCityList, factsYear } from "@/utills/helpers/drivingLicence";
import GuideShell from "@/components/DrivingLicence/GuideShell";
import GuideFaq from "@/components/DrivingLicence/GuideFaq";
import GuideSection from "@/components/DrivingLicence/GuideSection";
import GuideSteps from "@/components/DrivingLicence/GuideSteps";
import AgencyLink from "@/components/DrivingLicence/AgencyLink";
import {
  guideLinkChipClass,
  guideListClass,
  guideTextClass,
} from "@/components/DrivingLicence/classes";

type Props = { params: Promise<{ locale: string }> };

/** What to have ready before booking, and on the exam day. */
const NEED_KEYS = ["needId", "needPhone", "needPay", "needExamDay"] as const;

/** The page's sections, in render order; each id is the section's anchor (`…/registration#cancel`). */
type RegistrationSection =
  "need" | "theory" | "yard" | "city" | "cancel" | "faq" | "prepare";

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
    t("theoryStep5", { first: fees.theoryFirst, retake: fees.theoryRetake }),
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
  const gel = (amount: number) => t("amountGel", { amount });
  const facts = [
    {
      key: "booking",
      value: t("regFactBookingValue"),
      label: t("regFactBookingLabel"),
    },
    {
      key: "theory",
      value: gel(fees.theoryFirst),
      label: t("regFactTheoryLabel", { retake: fees.theoryRetake }),
    },
    { key: "city", value: gel(fees.cityExit), label: t("regFactCityLabel") },
    {
      key: "cancel",
      value: t("regFactCancelValue", { hours: d.freeCancelHours }),
      label: t("regFactCancelLabel"),
    },
  ];
  const sectionTitles = {
    need: t("needTitle"),
    theory: t("theoryTitle"),
    yard: t("yardTitle"),
    city: t("cityTitle"),
    cancel: t("cancelTitle"),
    faq: t("faqTitle"),
    prepare: t("prepareTitle"),
  } satisfies Record<RegistrationSection, string>;
  const toc = Object.entries(sectionTitles).map(([id, title]) => ({
    id,
    title,
  }));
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
    {
      question: t("hubQ6", { days: d.yardAfterTheoryDays }),
      answer: t("hubA6", { days: d.yardAfterTheoryDays }),
    },
    {
      question: t("regQ5"),
      answer: t("regA5", {
        interval: d.yardFreeRetakeEveryDays,
        extra: YARD_EXAM_PRACTICE.extraTryGel,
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
      facts={facts}
      toc={toc}
    >
      <GuideSection id="need" title={sectionTitles.need}>
        <ul className={guideListClass}>
          {NEED_KEYS.map((key) => (
            <li key={key}>{t(key)}</li>
          ))}
        </ul>
      </GuideSection>

      <GuideSection id="theory" title={sectionTitles.theory}>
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
      </GuideSection>

      <GuideSection id="yard" title={sectionTitles.yard}>
        <p className={`mt-2 ${guideTextClass}`}>
          {t("yardText", { days: d.yardAfterTheoryDays })}
        </p>
        <p className={`mt-2 ${guideTextClass}`}>
          {t("yardTries", {
            interval: d.yardFreeRetakeEveryDays,
            extra: YARD_EXAM_PRACTICE.extraTryGel,
            freeDay: YARD_EXAM_PRACTICE.maxTriesOnFreeDay,
            otherDay: YARD_EXAM_PRACTICE.maxTriesOtherDays,
          })}
        </p>
      </GuideSection>

      <GuideSection id="city" title={sectionTitles.city}>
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
        <p className={`mt-2 ${guideTextClass}`}>
          {t("cityUnscheduled", { fee: CITY_EXAM_UNSCHEDULED_GEL })}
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
      </GuideSection>

      <GuideSection id="cancel" title={sectionTitles.cancel}>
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
      </GuideSection>

      <GuideFaq
        locale={locale}
        id="faq"
        title={sectionTitles.faq}
        items={faq}
      />

      <GuideSection id="prepare" title={sectionTitles.prepare}>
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
      </GuideSection>
    </GuideShell>
  );
}
