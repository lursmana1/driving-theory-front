import { useTranslations } from "next-intl";
import { LineIcon } from "@/components/Icon/LineIcon";
import type { AdViewProps } from "./adView";
import { AdBrand, AdCta, AdLabelLine, AdPromo } from "./AdParts";

/** The whole-site partner on the landing page: offer and perks on the left, code and button on the right. */
export function AdBanner({ view }: AdViewProps) {
  const t = useTranslations("Ads");
  return (
    <div className="grid overflow-hidden rounded-panel border border-line-strong bg-surface shadow-raised md:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="p-5 sm:p-8">
        <AdLabelLine view={view} />
        <div className="mt-4">
          <AdBrand view={view} large />
        </div>
        <p className="mt-5 font-georgian text-2xl font-bold leading-tight text-fg sm:text-3xl">
          {view.title}
        </p>
        <p className="mt-2 text-base leading-relaxed text-fg-muted">
          {view.text}
        </p>
        {view.perks.length > 0 && (
          <ul className="mt-5 space-y-2">
            {view.perks.map((perk) => (
              <li key={perk} className="flex items-start gap-2 text-sm text-fg">
                <LineIcon
                  name="check"
                  strokeWidth={2.5}
                  className="mt-0.5 h-4 w-4 text-success"
                />
                {perk}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="flex flex-col justify-center gap-4 border-t border-line bg-surface-muted p-5 sm:p-8 md:border-l md:border-t-0">
        {view.promo && (
          <>
            <p className="text-sm font-semibold text-fg">{t("promoTitle")}</p>
            <AdPromo promo={view.promo} />
          </>
        )}
        <AdCta view={view} className="h-12 w-full text-base" />
      </div>
    </div>
  );
}
