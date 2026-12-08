import type { AdLogo, Sponsor } from "@/CONSTS/sponsors";

/** Everything a card, strip or banner shows, decided once in `AdSlot` (texts already in the page language). */
export type AdView = {
  label: string;
  brand: string;
  logo: AdLogo;
  place: string;
  rating: Sponsor["rating"] | null;
  title: string;
  text: string;
  perks: string[];
  promo: Sponsor["promo"] | null;
  cta: string;
  link: {
    href: string;
    target: "_blank";
    rel: string;
    onClick: () => void;
  };
};

export type AdViewProps = { view: AdView };
