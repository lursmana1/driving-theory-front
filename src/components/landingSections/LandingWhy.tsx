import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  LANDING,
  LANDING_FEATURES,
  LANDING_SIGNS,
  type LandingFeature,
} from "@/CONSTS/landing";
import { getSigns } from "@/lib/signs";
import { LandingSectionHeader } from "./LandingSectionHeader";

/**
 * What is on the site: a wall of real road signs (→ /signs) and a plain list of everything else. On
 * desktop they are two equal halves that start and end on the same lines.
 * Every entry is a real link into the module (internal linking for SEO).
 */
export default async function LandingWhy() {
  const t = await getTranslations("Home");

  return (
    <section
      id="features"
      className={LANDING.section}
      aria-labelledby="why-title"
    >
      <div className="section">
        <LandingSectionHeader
          id="why-title"
          title={t("whyTitle")}
          subtitle={t("whySubtitle")}
        />
        <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-16">
          <SignWall title={t("featSignsTitle")} text={t("featSignsText")} />
          <ul className="flex flex-col divide-y divide-line border-y border-line max-lg:order-first">
            {LANDING_FEATURES.map((feature) => (
              <li key={feature.key} className="flex flex-1 items-center">
                <FeatureRow
                  feature={feature}
                  title={t(`${feature.key}Title` as "featPlanTitle")}
                  text={t(`${feature.key}Text` as "featPlanText")}
                  accountNote={t("featAccount")}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

type FeatureRowProps = {
  feature: LandingFeature;
  title: string;
  text: string;
  accountNote: string;
};

function FeatureRow({ feature, title, text, accountNote }: FeatureRowProps) {
  return (
    <Link
      href={feature.href}
      className="group grid w-full gap-x-6 gap-y-1 py-4 sm:max-lg:grid-cols-[13rem_minmax(0,1fr)] xl:grid-cols-[13rem_minmax(0,1fr)] xl:items-center"
    >
      <div>
        <h3 className="text-lg font-semibold text-fg transition-colors group-hover:text-accent">
          {title}
        </h3>
        {feature.account ? (
          <p className="text-xs text-fg-subtle">{accountNote}</p>
        ) : null}
      </div>
      <p className={LANDING.body}>{text}</p>
    </Link>
  );
}

async function SignWall({ title, text }: { title: string; text: string }) {
  const signs = new Map(
    getSigns(await getLocale()).map((sign) => [sign.slug, sign]),
  );

  return (
    <Link
      href="/signs"
      className="group flex flex-col justify-between gap-6 lg:border-y lg:border-line lg:py-6"
    >
      <div
        aria-hidden
        className="grid flex-1 grid-cols-5 content-evenly gap-4 sm:gap-6"
      >
        {LANDING_SIGNS.map((slug) => {
          const sign = signs.get(slug);
          return sign ? (
            <div key={slug} className="relative aspect-square">
              <Image
                src={sign.image}
                alt=""
                fill
                unoptimized
                className="object-contain"
              />
            </div>
          ) : null;
        })}
      </div>
      <div>
        <h3 className="text-lg font-semibold text-fg transition-colors group-hover:text-accent">
          {title}
        </h3>
        <p className={`mt-1 ${LANDING.body}`}>{text}</p>
      </div>
    </Link>
  );
}
