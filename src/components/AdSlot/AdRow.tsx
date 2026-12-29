import { LineIcon } from "@/components/Icon/LineIcon";
import type { AdViewProps } from "./adView";
import { AdLabelLine, AdOutLink } from "./AdParts";

/** The app's partner: who and where in one row, and a green button that calls. */
export function AdRow({ view }: AdViewProps) {
  return (
    <div className="flex items-center gap-3 rounded-card bg-accent-soft p-3">
      {/* eslint-disable-next-line @next/next/no-img-element -- a ~25 KB logo; next/image would spend the Vercel image quota for nothing */}
      <img
        src={view.logo}
        alt=""
        width={52}
        height={52}
        className="shrink-0 rounded-full bg-plate"
      />
      <div className="min-w-0 flex-1">
        <AdLabelLine view={view} />
        <p className="leading-snug font-bold">{view.brand}</p>
        <p className="text-sm text-fg-muted">{view.place}</p>
      </div>
      <AdOutLink
        link={view.call}
        label={view.call.label}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-control bg-success-strong text-on-success active:scale-95"
      >
        <LineIcon name="phone" className="h-5.5 w-5.5" />
      </AdOutLink>
    </div>
  );
}
