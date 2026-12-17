import type { AdViewProps } from "./adView";
import { AD_BOX_CLASS, AdBrand, AdLabelLine, AdOutLink } from "./AdParts";

const STRIP_LINK_CLASS =
  "hit-area text-sm font-semibold text-accent! hover:underline";

/** One-line partner: brand, the offer in a sentence, a call link and a WhatsApp link (signs). */
export function AdStrip({ view }: AdViewProps) {
  return (
    <div className={`rounded-card p-3 shadow-card sm:p-4 ${AD_BOX_CLASS}`}>
      <AdLabelLine view={view} />
      {/* The link wraps under the text on phones instead of squeezing it. */}
      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
        <AdBrand view={view} />
        <div className="min-w-0 flex-1 basis-56">
          <p className="text-sm font-semibold text-fg">{view.title}</p>
          <p className="text-xs text-fg-subtle">{view.text}</p>
        </div>
        <div className="ml-auto flex shrink-0 flex-wrap gap-x-4 gap-y-2">
          <AdOutLink link={view.call} className={STRIP_LINK_CLASS}>
            {view.call.label} →
          </AdOutLink>
          {view.whatsapp && (
            <AdOutLink link={view.whatsapp} className={STRIP_LINK_CLASS}>
              {view.whatsapp.label} →
            </AdOutLink>
          )}
        </div>
      </div>
    </div>
  );
}
