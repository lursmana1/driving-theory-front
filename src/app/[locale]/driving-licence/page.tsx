import { getTranslations, setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { buildMetadata } from "@/lib/seo";
import { getExamRules, DEFAULT_CATEGORY_ID } from "@/CONSTS/categories";
import { CITY_ROUTES_HUB_HREF } from "@/CONSTS/cityRoutes";
import {
  DRIVING_LICENCE_HREF,
  LICENCE_DEADLINES,
  LICENCE_FACTS_CHECKED,
  LICENCE_FEES_GEL,
  LICENCE_REGISTRATION_HREF,
} from "@/CONSTS/drivingLicence";
import {
  examCityList,
  factsYear,
  firstTryCostGel,
} from "@/utills/helpers/drivingLicence";
import GuideShell from "@/components/DrivingLicence/GuideShell";
import GuideFaq from "@/components/DrivingLicence/GuideFaq";
import LicenceAgeTable from "@/components/DrivingLicence/LicenceAgeTable";
import {
  guideButtonClass,
  guideCardClass,
  guideHighlightCardClass,
  guideHeadingClass,
  guideLinkChipClass,
  guideListClass,
  guideTextClass,
} from "@/components/DrivingLicence/classes";

type Props = { params: Promise<{ locale: string }> };

const DOCUMENT_KEYS = ["docId", "docHealth", "docSchool", "docMinor"] as const;

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (hasLocale(routing.locales, locale)) setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "DrivingLicence" });
  return buildMetadata({
    title: t("hubMetaTitle", { year: factsYear(LICENCE_FACTS_CHECKED) }),
    description: t("hubMetaDescription"),
    path: DRIVING_LICENCE_HREF,
    locale,
  });
}

/** "How to get a driving licence": the three exams, minimum ages, documents, costs and FAQ. Server only. */
export default async function DrivingLicencePage({ params }: Props) {
  const { locale } = await params;
  if (hasLocale(routing.locales, locale)) setRequestLocale(locale);
  const [t, tHeader] = await Promise.all([
    getTranslations("DrivingLicence"),
    getTranslations("Header"),
  ]);

  const rules = getExamRules(DEFAULT_CATEGORY_ID);
  const fees = LICENCE_FEES_GEL;
  const total = firstTryCostGel(fees);
  const steps = [
    {
      key: "theory",
      title: t("stepTheoryTitle"),
      text: t("stepTheoryText", {
        total: rules.totalQuestions,
        pass: rules.passScore,
      }),
      link: {
        href: `/tickets/${DEFAULT_CATEGORY_ID}`,
        label: t("stepTheoryLink"),
      },
    },
    {
      key: "yard",
      title: t("stepYardTitle"),
      text: t("stepYardText", { days: LICENCE_DEADLINES.yardAfterTheoryDays }),
      link: { href: "/yard-exam", label: t("stepYardLink") },
    },
    {
      key: "city",
      title: t("stepCityTitle"),
      text: t("stepCityText", { days: LICENCE_DEADLINES.cityAfterYardDays }),
      link: { href: CITY_ROUTES_HUB_HREF, label: t("stepCityLink") },
    },
  ];
  const costs = [
    t("costTheory", {
      first: fees.theoryFirst,
      production: fees.licenceProduction,
      exit: fees.theoryExit,
      retake: fees.theoryRetake,
    }),
    t("costYard", { days: LICENCE_DEADLINES.yardFreeRetakeEveryDays }),
    t("costCity", { fee: fees.cityExit }),
  ];
  const faq = [
    {
      question: t("hubQ1"),
      answer: t("hubA1", { cities: examCityList(locale) }),
    },
    { question: t("hubQ2"), answer: t("hubA2") },
    {
      question: t("hubQ3"),
      answer: t("hubA3", {
        yard: LICENCE_DEADLINES.yardAfterTheoryDays,
        city: LICENCE_DEADLINES.cityAfterYardDays,
      }),
    },
    {
      question: t("hubQ4"),
      answer: t("hubA4", {
        total,
        theory: fees.theoryFirst,
        city: fees.cityExit,
      }),
    },
    { question: t("hubQ5"), answer: t("hubA5") },
  ];

  return (
    <GuideShell
      locale={locale}
      crumbs={[
        { name: tHeader("navHome"), href: "/" },
        { name: t("breadcrumb"), href: DRIVING_LICENCE_HREF },
      ]}
      title={t("hubTitle")}
      intro={t("hubIntro")}
    >
      <section aria-labelledby="guide-steps" className={guideCardClass}>
        <h2 id="guide-steps" className={guideHeadingClass}>
          {t("stepsTitle")}
        </h2>
        <ol className="mt-4 flex flex-col gap-5">
          {steps.map((step, i) => (
            <li key={step.key} className="flex flex-col gap-2">
              <h3 className="text-base font-bold text-fg">
                {i + 1}. {step.title}
              </h3>
              <p className={guideTextClass}>{step.text}</p>
              <Link
                href={step.link.href}
                className={`${guideLinkChipClass} self-start`}
              >
                {step.link.label}
              </Link>
            </li>
          ))}
        </ol>
        <p className={`mt-5 ${guideTextClass}`}>{t("stepsNote")}</p>
      </section>

      <section
        aria-labelledby="guide-registration"
        className={guideHighlightCardClass}
      >
        <h2 id="guide-registration" className={guideHeadingClass}>
          {t("registrationCardTitle")}
        </h2>
        <p className={`mt-2 ${guideTextClass}`}>{t("registrationCardText")}</p>
        <Link
          href={LICENCE_REGISTRATION_HREF}
          className={`${guideButtonClass} mt-4`}
        >
          {t("registrationCardLink")}
        </Link>
      </section>

      <LicenceAgeTable />

      <section aria-labelledby="guide-documents" className={guideCardClass}>
        <h2 id="guide-documents" className={guideHeadingClass}>
          {t("documentsTitle")}
        </h2>
        <ul className={guideListClass}>
          {DOCUMENT_KEYS.map((key) => (
            <li key={key}>{t(key)}</li>
          ))}
        </ul>
        <p className={`mt-3 ${guideTextClass}`}>{t("documentsNote")}</p>
      </section>

      <section aria-labelledby="guide-cost" className={guideCardClass}>
        <h2 id="guide-cost" className={guideHeadingClass}>
          {t("costTitle")}
        </h2>
        <ul className={guideListClass}>
          {costs.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="mt-3 text-sm font-semibold leading-7 text-fg sm:text-body">
          {t("costTotal", { total })}
        </p>
        <p className={`mt-2 ${guideTextClass}`}>{t("costDiscount")}</p>
        <p className={`mt-2 ${guideTextClass}`}>
          {t("costReady", {
            days: LICENCE_DEADLINES.licenceReadyWorkdays,
            one: fees.expressOneDay,
            two: fees.expressTwoDays,
          })}
        </p>
      </section>

      <GuideFaq locale={locale} title={t("faqTitle")} items={faq} />
    </GuideShell>
  );
}
