import type { ReactNode } from "react";
import {
  guideCardClass,
  guideHeadingClass,
  guideHighlightCardClass,
} from "./classes";

type Props = {
  /** Anchor of the section (contents links, shareable `#id` URLs); its h2 gets `<id>-title`. Unique on the page. */
  id: string;
  title: string;
  /** The block that leads on to the next page gets an accent border. */
  isHighlighted?: boolean;
  children: ReactNode;
};

/** One block of a driving-licence guide page: a card with its own h2. */
export default function GuideSection({
  id,
  title,
  isHighlighted = false,
  children,
}: Props) {
  const cardClass = isHighlighted ? guideHighlightCardClass : guideCardClass;
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`${cardClass} scroll-mt-20`}
    >
      <h2 id={`${id}-title`} className={guideHeadingClass}>
        {title}
      </h2>
      {children}
    </section>
  );
}
