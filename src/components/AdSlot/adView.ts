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
  call: AdButtonLink;
  /** „WhatsApp-ზე მიწერა“: opens a chat; `null` when the deal has no WhatsApp number. */
  whatsapp: AdButtonLink | null;
  /** The advertiser's site with UTM tags; `null` when the deal has no site (the logo is then not a link). */
  site: AdLink | null;
};

/** An outside link of the ad: where it goes and the click it counts. */
export type AdLink = { href: string; onClick: () => void };

/** An outside link shown as a button with its own text. */
export type AdButtonLink = AdLink & { label: string };

export type AdViewProps = { view: AdView };
