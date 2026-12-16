import type { AdViewProps } from "./adView";
import { AD_BOX_CLASS, AdBrand, AdCallLink, AdLabelLine } from "./AdParts";

/** One-line partner: brand, the offer in a sentence and a call link (signs). */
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
        <AdCallLink
          view={view}
          className="hit-area ml-auto shrink-0 text-sm font-semibold text-accent! hover:underline"
        >
          {view.call.label} →
        </AdCallLink>
      </div>
    </div>
  );
}
