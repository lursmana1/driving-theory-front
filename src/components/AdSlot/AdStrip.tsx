import { useTranslations } from "next-intl";
import type { AdViewProps } from "./adView";
import { AdBrand, AdLabelLine } from "./AdParts";

/** One-line supporter: brand, the offer in a sentence and a text link (plan home, signs). */
export function AdStrip({ view }: AdViewProps) {
  const t = useTranslations("Ads");
  return (
    <div className="min-h-32 rounded-card border border-line bg-surface p-3 shadow-card sm:p-4">
      <AdLabelLine view={view} />
      {/* The link wraps under the text on phones instead of squeezing it. */}
      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
        <AdBrand view={view} />
        <div className="min-w-0 flex-1 basis-56">
          <p className="text-sm font-semibold text-fg">{view.title}</p>
          <p className="text-xs text-fg-subtle">
            {view.text}
            {view.promo &&
              ` ${t("promoShort", { code: view.promo.code, discount: view.promo.discount })}`}
          </p>
        </div>
        <a
          {...view.link}
          className="hit-area ml-auto shrink-0 text-sm font-semibold text-accent! hover:underline"
        >
          {view.cta} →
        </a>
      </div>
    </div>
  );
}
