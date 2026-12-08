import { getTranslations, setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { buildMetadata } from "@/lib/seo";
import { getExamRules, DEFAULT_CATEGORY_ID } from "@/CONSTS/categories";
import { CITY_ROUTES_HUB_HREF, EXAM_CITIES } from "@/CONSTS/cityRoutes";
import {
  DRIVING_LICENCE_HREF,
  CITY_EXAM_UNSCHEDULED_GEL,
  LICENCE_DEADLINES,
  LICENCE_FACTS_CHECKED,
  LICENCE_FEES_GEL,
  LICENCE_MIN_AGES,
  LICENCE_REGISTRATION_HREF,
  YARD_EXAM_PRACTICE,
} from "@/CONSTS/drivingLicence";
import {
  examCityList,
  factsYear,
  firstTryCostGel,
} from "@/utills/helpers/drivingLicence";
import GuideShell from "@/components/DrivingLicence/GuideShell";
import GuideSection from "@/components/DrivingLicence/GuideSection";
import GuideTimeline from "@/components/DrivingLicence/GuideTimeline";
import GuideCostList from "@/components/DrivingLicence/GuideCostList";
import GuideFaq from "@/components/DrivingLicence/GuideFaq";
import LicenceAgeGrid from "@/components/DrivingLicence/LicenceAgeGrid";
import {
  guideButtonClass,
  guideListClass,
  guideTextClass,
} from "@/components/DrivingLicence/classes";

type Props = { params: Promise<{ locale: string }> };

const DOCUMENT_KEYS = ["docId", "docHealth", "docSchool", "docMinor"] as const;

/** The page's sections, in render order; each id is the section's anchor (`/driving-licence#cost`). */
type HubSection =
  "steps" | "registration" | "age" | "documents" | "cost" | "faq";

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

/** "How to get a driving licence": key facts, the three exams, minimum ages, documents, costs and FAQ. Server only. */
export default async function DrivingLicencePage({ params }: Props) {
  const { locale } = await params;
  if (hasLocale(routing.locales, locale)) setRequestLocale(locale);
  const [t, tHeader] = await Promise.all([
    getTranslations("DrivingLicence"),
    getTranslations("Header"),
  ]);

  const rules = getExamRules(DEFAULT_CATEGORY_ID);
  const fees = LICENCE_FEES_GEL;
  const d = LICENCE_DEADLINES;
  const total = firstTryCostGel(fees);
  const gel = (amount: number) => t("amountGel", { amount });
  const ageB = LICENCE_MIN_AGES.find((row) => row.category === "B")?.age;

  const sectionTitles = {
    steps: t("stepsTitle"),
    registration: t("registrationCardTitle"),
    age: t("ageTitle"),
    documents: t("documentsTitle"),
    cost: t("costTitle"),
    faq: t("faqTitle"),
  } satisfies Record<HubSection, string>;
  const toc = Object.entries(sectionTitles).map(([id, title]) => ({
    id,
    title,
  }));

  const facts = [
    {
      key: "cost",
      value: t("factCostValue", { total }),
      label: t("factCostLabel"),
    },
    {
      key: "age",
      value: t("ageYears", { age: ageB ?? "" }),
      label: t("factAgeLabel"),
    },
    {
      key: "exams",
      value: t("factExamsValue"),
      label: t("factExamsLabel"),
    },
    {
      key: "cities",
      value: t("factCitiesValue", { count: EXAM_CITIES.length }),
      label: t("factCitiesLabel"),
    },
  ];
  const steps = [
    {
      key: "theory",
      title: t("stepTheoryTitle"),
      text: t("stepTheoryText", {
        total: rules.totalQuestions,
        pass: rules.passScore,
      }),
      when: t("stepTheoryWhen"),
      cost: gel(fees.theoryFirst),
      link: {
        href: `/tickets/${DEFAULT_CATEGORY_ID}`,
        label: t("stepTheoryLink"),
      },
    },
    {
      key: "yard",
      title: t("stepYardTitle"),
      text: t("stepYardText"),
      when: t("stepYardWhen", { days: d.yardAfterTheoryDays }),
      cost: t("stepYardCost"),
      link: { href: "/yard-exam", label: t("stepYardLink") },
    },
    {
      key: "city",
      title: t("stepCityTitle"),
      text: t("stepCityText"),
      when: t("stepCityWhen", { days: d.cityAfterYardDays }),
      cost: gel(fees.cityExit),
      link: { href: CITY_ROUTES_HUB_HREF, label: t("stepCityLink") },
    },
  ];
  const costRows = [
    {
      key: "theoryFirst",
      label: t("costRowTheoryFirst"),
      note: t("costRowTheoryFirstNote", {
        production: fees.licenceProduction,
        exit: fees.theoryExit,
      }),
      amount: gel(fees.theoryFirst),
    },
    {
      key: "theoryRetake",
      label: t("costRowTheoryRetake"),
      amount: gel(fees.theoryRetake),
    },
    {
      key: "yard",
      label: t("costRowYard"),
      note: t("costRowYardNote", { days: d.yardFreeRetakeEveryDays }),
      amount: t("amountFree"),
    },
    {
      key: "yardExtra",
      label: t("costRowYardExtra"),
      amount: gel(YARD_EXAM_PRACTICE.extraTryGel),
    },
    { key: "city", label: t("costRowCity"), amount: gel(fees.cityExit) },
    {
      key: "cityUnscheduled",
      label: t("costRowCityUnscheduled"),
      amount: gel(CITY_EXAM_UNSCHEDULED_GEL),
    },
  ];
  const expressRows = [
    {
      key: "one",
      label: t("costRowExpressOne"),
      amount: gel(fees.expressOneDay),
    },
    {
      key: "two",
      label: t("costRowExpressTwo"),
      amount: gel(fees.expressTwoDays),
    },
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
        yard: d.yardAfterTheoryDays,
        city: d.cityAfterYardDays,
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
    {
      question: t("hubQ6", { days: d.yardAfterTheoryDays }),
      answer: t("hubA6", { days: d.yardAfterTheoryDays }),
    },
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
      facts={facts}
      toc={toc}
    >
      <GuideSection id="steps" title={sectionTitles.steps}>
        <GuideTimeline steps={steps} />
        <p className={guideTextClass}>{t("stepsNote")}</p>
      </GuideSection>

      <GuideSection
        id="registration"
        title={sectionTitles.registration}
        isHighlighted
      >
        <p className={`mt-2 ${guideTextClass}`}>{t("registrationCardText")}</p>
        <Link
          href={LICENCE_REGISTRATION_HREF}
          className={`${guideButtonClass} mt-4`}
        >
          {t("registrationCardLink")}
        </Link>
      </GuideSection>

      <LicenceAgeGrid id="age" title={sectionTitles.age} />

      <GuideSection id="documents" title={sectionTitles.documents}>
        <ul className={guideListClass}>
          {DOCUMENT_KEYS.map((key) => (
            <li key={key}>{t(key)}</li>
          ))}
        </ul>
        <p className={`mt-3 ${guideTextClass}`}>{t("documentsNote")}</p>
      </GuideSection>

      <GuideSection id="cost" title={sectionTitles.cost}>
        <GuideCostList
          rows={costRows}
          total={{ label: t("costRowTotal"), amount: gel(total) }}
        />
        <p className={`mt-2 ${guideTextClass}`}>{t("costDiscount")}</p>
        <p className="mt-4 text-sm font-semibold leading-7 text-fg sm:text-body">
          {t("costExpressTitle", { days: d.licenceReadyWorkdays })}
        </p>
        <GuideCostList rows={expressRows} />
      </GuideSection>

      <GuideFaq
        locale={locale}
        id="faq"
        title={sectionTitles.faq}
        items={faq}
      />
    </GuideShell>
  );
}
