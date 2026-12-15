import { Link } from "@/i18n/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { LANDING } from "@/CONSTS/landing";
import { DEFAULT_CATEGORY_ID, getExamRules } from "@/CONSTS/categories";
import { getLandingTicket, LANDING_TICKETS } from "@/api/landingDemo";
import { LandingHeroRoad } from "./LandingHeroRoad";
import LandingDemoTicket from "./LandingDemoTicket";
import { DEMO_LABEL_KEYS } from "./landingLabels";

/**
 * What it is, what you get and where to start on the left (two buttons, and a quiet link for those
 * who only want the tickets); the thing itself, a real ticket to answer, on the right. Anything else
 * belongs further down the page.
 */
export default async function LandingHero() {
  const locale = await getLocale();
  const [t, demo] = await Promise.all([
    getTranslations("Home"),
    getLandingTicket(LANDING_TICKETS.hero, locale),
  ]);
  const rulesB = getExamRules(DEFAULT_CATEGORY_ID);

  return (
    <section className="font-georgian" aria-labelledby="hero-title">
      {/* Top-aligned: the ticket grows when it is answered, the text must not move. */}
      <div className="section grid items-start gap-10 py-10 md:py-14 lg:grid-cols-2 lg:gap-16 lg:py-16">
        <div className="min-w-0 lg:pt-14">
          <h1 id="hero-title" className={`max-w-md ${LANDING.headingHero}`}>
            {t("heroTitleLine1")}
          </h1>
          {/* Plain text, not a badge: searches for „…ბილეთები 2026“ need the year on the page. */}
          <p className="mt-3 text-sm font-medium text-fg-subtle">
            {t("heroRulesNote", {
              pass: rulesB.passScore,
              total: rulesB.totalQuestions,
            })}
          </p>
          {/* One size for both; only the tone tells the promise from the details. */}
          <div className="mt-5 max-w-lg space-y-3 text-base leading-relaxed text-fg-muted lg:mt-6 lg:text-lg lg:leading-relaxed">
            <p className="font-medium text-fg">{t("heroLead")}</p>
            <p>{t("heroDescription")}</p>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-8">
            <Link href="/plan" className={LANDING.heroPrimaryCta}>
              {t("heroCta1")}
            </Link>
            <Link href="/subjectpicker" className={LANDING.heroSecondaryCta}>
              {t("heroCta2")}
            </Link>
          </div>
          <Link
            href={`/tickets/${DEFAULT_CATEGORY_ID}`}
            className={`mt-3 ${LANDING.textLink}`}
          >
            {t("heroTicketsLink")}
          </Link>
        </div>

        {demo ? (
          <LandingDemoTicket
            question={demo}
            labels={Object.fromEntries(
              DEMO_LABEL_KEYS.map((k) => [k, t.raw(k) as string]),
            )}
          />
        ) : (
          <LandingHeroRoad />
        )}
      </div>
    </section>
  );
}
