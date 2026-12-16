import type { ReactNode } from "react";
import { LineIcon } from "@/components/Icon/LineIcon";
import type { AdView } from "./adView";

/**
 * The partner's box: light brand blue with a blue border, so it reads as „not prava.ge's own content“ at a glance
 * (owner 12-16: the white card blended in). Both themes have their own `accent-soft`.
 */
export const AD_BOX_CLASS = "border border-accent/40 bg-accent-soft";

/** „პარტნიორი“: a sponsored message is always marked. */
export function AdLabelLine({ view }: { view: AdView }) {
  return <p className="text-xs font-semibold text-fg-muted">{view.label}</p>;
}

/** Logo, brand name and city. `large` is the landing banner's size. */
export function AdBrand({
  view,
  large = false,
}: {
  view: AdView;
  large?: boolean;
}) {
  const size = large ? 72 : 56;
  return (
    <div className="flex items-center gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element -- a 12 KB logo; next/image would spend the Vercel image quota for nothing */}
      <img
        src={view.logo}
        alt=""
        width={size}
        height={size}
        // A real circle: the schools' logos are round emblems on a white square.
        className="shrink-0 rounded-full bg-plate"
      />
      <div className="min-w-0">
        <p className="truncate text-base font-bold text-fg">{view.brand}</p>
        <p className="text-sm text-fg-muted">{view.place}</p>
      </div>
    </div>
  );
}

/** The advertiser's call link, always marked `sponsored`. */
export function AdCallLink({
  view,
  className,
  children,
}: {
  view: AdView;
  className: string;
  children: ReactNode;
}) {
  return (
    <a
      href={view.call.href}
      rel="sponsored"
      onClick={view.call.onClick}
      className={className}
    >
      {children}
    </a>
  );
}

/**
 * „დარეკვა · 599 40 18 51“ as a 44 px green button: green means „call“ on every phone, and it keeps the partner's
 * button apart from the site's own blue ones (owner 12-16). `!`: inside the antd exam result modal its unlayered
 * link reset beats plain utilities.
 */
export function AdCallButton({
  view,
  className = "",
}: {
  view: AdView;
  className?: string;
}) {
  return (
    <AdCallLink
      view={view}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-control bg-success-strong! px-6 text-sm font-semibold text-on-success! transition hover:bg-success! ${className}`}
    >
      <LineIcon name="phone" className="h-4 w-4" />
      {view.call.label}
    </AdCallLink>
  );
}
