import type { ReactNode } from "react";
import {
  guideCardClass,
  guideHeadingClass,
  guideHighlightCardClass,
} from "./classes";

type Props = {
  /** Links the section to its h2 for screen readers; unique on the page. */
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
    <section aria-labelledby={id} className={cardClass}>
      <h2 id={id} className={guideHeadingClass}>
        {title}
      </h2>
      {children}
    </section>
  );
}
