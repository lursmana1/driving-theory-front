import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { LANDING } from "@/CONSTS/landing";
import { DEFAULT_CATEGORY_ID } from "@/CONSTS/categories";
import { DRIVING_LICENCE_HREF } from "@/CONSTS/drivingLicence";
import { CITY_ROUTES_HUB_HREF } from "@/CONSTS/cityRoutes";
import { SocialLinks } from "@/components/SocialLinks";

/** Two balanced link groups; labels resolve against `Home`. */
const FOOTER_GROUPS = [
  {
    titleKey: "footerLearn",
    links: [
      { href: "/plan", labelKey: "footerPlan" },
      { href: "/subjectpicker", labelKey: "footerSimulation" },
      { href: `/tickets/${DEFAULT_CATEGORY_ID}`, labelKey: "footerTopics" },
      { href: "/signs", labelKey: "footerSigns" },
      { href: "/blogs", labelKey: "footerBlogs" },
    ],
  },
  {
    titleKey: "footerExams",
    links: [
      { href: DRIVING_LICENCE_HREF, labelKey: "footerDrivingLicence" },
      { href: "/yard-exam", labelKey: "footerYardExam" },
      { href: "/city-exam", labelKey: "footerCityExam" },
      { href: CITY_ROUTES_HUB_HREF, labelKey: "footerCityRoutes" },
    ],
  },
] as const;

/** About the site itself: one short row at the bottom. */
const FOOTER_META_LINKS = [
  { href: "/about", labelKey: "footerAbout" },
  { href: "/privacy", labelKey: "footerPrivacy" },
  { href: "/#faq", labelKey: "footerFaq" },
] as const;

/** ≥ 44 px tap rows on phones, a plain text list from `sm` up. */
const footerLinkClass =
  "flex min-h-11 items-center text-sm leading-snug text-fg-muted transition-colors hover:text-accent sm:min-h-0 sm:py-1";

const metaLinkClass =
  "hit-area underline-offset-2 hover:text-fg hover:underline";

/** Site-wide footer (server-rendered, so its links are plain HTML that search engines follow). */
export default async function SiteFooter() {
  const t = await getTranslations("Home");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface text-fg installed:hidden">
      <div className="section grid gap-6 py-8 sm:grid-cols-3 sm:gap-10 sm:py-12">
        <div>
          <div className="flex items-center gap-2.5">
            <span className={LANDING.footerLogoMark} aria-hidden>
              P
            </span>
            <span className="text-lg font-bold text-fg">prava.ge</span>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-6 text-fg-muted">
            {t("footerBrand")}
          </p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-fg-subtle">
            {t("footerFollow")}
          </p>
          <SocialLinks linkClassName={footerLinkClass} />
        </div>

        <div className="grid grid-cols-2 gap-x-4 sm:col-span-2 sm:gap-x-10">
          {FOOTER_GROUPS.map((group) => (
            <nav key={group.titleKey} aria-label={t(group.titleKey)}>
              <h2 className="text-xs font-semibold uppercase tracking-wide text-fg-subtle">
                {t(group.titleKey)}
              </h2>
              <ul className="mt-1 sm:mt-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={footerLinkClass}>
                      {t(link.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-line">
        <div className="section flex flex-wrap items-center gap-x-5 gap-y-1 py-4 text-xs text-fg-subtle">
          <span>{t("footerCopyright", { year })}</span>
          {FOOTER_META_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={metaLinkClass}>
              {t(link.labelKey)}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
