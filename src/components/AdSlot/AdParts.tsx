import type { ReactNode } from "react";
import { LineIcon } from "@/components/Icon/LineIcon";
import type { AdTextLink, AdLink, AdView } from "./adView";

/**
 * The partner's box: light brand blue with a blue border, so it reads as „not prava.ge's own content“ at a glance
 * (owner 12-16: the white card blended in). Both themes have their own `accent-soft`.
 */
export const AD_BOX_CLASS = "border border-accent/40 bg-accent-soft";

/** „პარტნიორი“: a sponsored message is always marked. */
export function AdLabelLine({ view }: { view: AdView }) {
  return <p className="text-xs font-semibold text-fg-muted">{view.label}</p>;
}

/**
 * An outside link of the ad, always marked `sponsored`. Web links open in a new tab so the reader keeps their place on
 * prava.ge; the referrer is kept on purpose (the advertiser's analytics sees prava.ge).
 */
export function AdOutLink({
  link,
  label,
  className,
  children,
}: {
  link: AdLink;
  /** For a link that is only an icon. */
  label?: string;
  className: string;
  children: ReactNode;
}) {
  const isWeb = link.href.startsWith("https:");
  return (
    <a
      href={link.href}
      target={isWeb ? "_blank" : undefined}
      rel={isWeb ? "sponsored noopener" : "sponsored"}
      onClick={link.onClick}
      aria-label={label}
      className={className}
    >
      {children}
    </a>
  );
}

/**
 * Logo, brand name and city; a link to the advertiser's site when the deal has one. The domain under the name, blue and
 * underlined, is what tells people (phones have no hover) that the block is a link and where it goes (owner 12-17).
 * `large` is the landing banner's size.
 */
export function AdBrand({
  view,
  large = false,
}: {
  view: AdView;
  large?: boolean;
}) {
  const size = large ? 72 : 56;
  const domain = view.site?.label;
  const content = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- a ~25 KB logo; next/image would spend the Vercel image quota for nothing */}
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
        <p className="text-sm text-fg-muted">
          {view.place}
          {domain && (
            <>
              {" · "}
              <span className="font-medium text-accent underline decoration-1 underline-offset-4 group-hover:decoration-2">
                {domain}
                <span aria-hidden> ↗</span>
              </span>
            </>
          )}
        </p>
      </div>
    </>
  );

  if (!view.site) {
    return <div className="flex items-center gap-3">{content}</div>;
  }
  // inline-flex: only the logo and the text are the link, not the empty row beside them (stray taps would count as
  // site clicks in the partner's report).
  return (
    <AdOutLink
      link={view.site}
      className="group inline-flex min-w-0 max-w-full items-center gap-3"
    >
      {content}
    </AdOutLink>
  );
}

/**
 * 44 px button. `!`: inside the antd exam result modal its unlayered link reset beats plain utilities.
 */
const AD_BUTTON_CLASS =
  "inline-flex h-11 items-center justify-center gap-2 rounded-control px-6 text-sm font-semibold transition";

/**
 * „დარეკვა · 599 40 18 51“ green (green means „call“ on every phone, and it keeps the partner's button apart from the
 * site's own blue ones, owner 12-16), then „WhatsApp-ზე მიწერა“ as a quieter outlined button when the deal has one.
 * `className` places the pair (a row in the card, a column in the banner).
 */
export function AdButtons({
  view,
  className,
}: {
  view: AdView;
  className: string;
}) {
  return (
    <div className={className}>
      <AdButton
        link={view.call}
        icon="phone"
        tone="bg-success-strong! text-on-success! hover:bg-success!"
      />
      {view.whatsapp && (
        <AdButton
          link={view.whatsapp}
          icon="chat"
          tone="border border-line bg-surface text-fg! hover:bg-surface-muted"
        />
      )}
    </div>
  );
}

function AdButton({
  link,
  icon,
  tone,
}: {
  link: AdTextLink;
  icon: "phone" | "chat";
  tone: string;
}) {
  return (
    <AdOutLink link={link} className={`${AD_BUTTON_CLASS} ${tone}`}>
      <LineIcon name={icon} className="h-4 w-4" />
      {link.label}
    </AdOutLink>
  );
}
