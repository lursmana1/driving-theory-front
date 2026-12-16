/** Everything a card, strip or banner shows, decided once in `AdSlot` (texts already in the page language). */
export type AdView = {
  label: string;
  brand: string;
  logo: string;
  /** „გორი · 599 40 18 51“: where the advertiser works and its number. */
  place: string;
  title: string;
  text: string;
  /** The „დარეკვა“ link: dials the advertiser and counts the click. */
  call: { label: string; href: string; onClick: () => void };
};

export type AdViewProps = { view: AdView };
