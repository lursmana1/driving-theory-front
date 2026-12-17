/** Everything a card, strip or banner shows, decided once in `AdSlot` (texts already in the page language). */
export type AdView = {
  label: string;
  brand: string;
  logo: string;
  /** „გორი“: where the advertiser works (the number is on the call button). */
  place: string;
  title: string;
  text: string;
  /** „დარეკვა · 599 40 18 51“: dials the advertiser and counts the click. */
  call: AdTextLink;
  /** „WhatsApp-ზე მიწერა“: opens a chat; `null` when the deal has no WhatsApp number. */
  whatsapp: AdTextLink | null;
  /**
   * The advertiser's site with UTM tags, labelled with its domain (shown as a link under the brand); `null` when the
   * deal has no site (the logo is then not a link).
   */
  site: AdTextLink | null;
};

/** An outside link of the ad: where it goes and the click it counts. */
export type AdLink = { href: string; onClick: () => void };

/** An outside link with its own text (a button label, the site's domain). */
export type AdTextLink = AdLink & { label: string };

export type AdViewProps = { view: AdView };
