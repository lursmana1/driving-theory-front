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
  call: { label: string; href: string; onClick: () => void };
};

export type AdViewProps = { view: AdView };
