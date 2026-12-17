import type { AdViewProps } from "./adView";
import { AD_BOX_CLASS, AdBrand, AdButtons, AdLabelLine } from "./AdParts";

/** Partner card between content blocks: brand, offer, call and WhatsApp buttons. */
export function AdCard({ view }: AdViewProps) {
  return (
    <div className={`rounded-card p-4 shadow-card sm:p-5 ${AD_BOX_CLASS}`}>
      <AdLabelLine view={view} />
      <div className="mt-3">
        <AdBrand view={view} />
      </div>
      <p className="mt-4 font-georgian text-lg font-bold leading-snug text-fg">
        {view.title}
      </p>
      <p className="mt-1 text-sm leading-relaxed text-fg-muted">{view.text}</p>
      <AdButtons view={view} className="mt-4 flex flex-wrap gap-2" />
    </div>
  );
}
