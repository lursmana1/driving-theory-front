import { useState } from "react";
import { useTranslations } from "next-intl";
import QuestionImage from "@/components/QuestionImage/QuestionImage";
import { ticketPhotoShape } from "@/utills/helpers/ticketPhoto";

type AppPhotoProps = { src: string; alt: string };

/**
 * A ticket's photo from edge to edge. The bottom 13 % of a road photo is an empty dark strip, cut off to make room for
 * the answers. A tap shows the whole photo then, because a near car can reach into the strip. The few photos with a
 * car's light in the strip keep it (`ticketPhotoShape`): the light can decide the answer.
 */
export function AppPhoto({ src, alt }: AppPhotoProps) {
  const t = useTranslations("AppTickets");
  const [isWhole, setIsWhole] = useState(false);
  const photo = (
    <QuestionImage src={src} alt={alt} className="scale-102" priority />
  );
  if (ticketPhotoShape(src) !== "road") {
    return <div className="overflow-hidden">{photo}</div>;
  }

  const height = isWhole ? "" : "max-h-[46.9cqw]";
  return (
    <div className="@container">
      <button
        type="button"
        onClick={() => setIsWhole((whole) => !whole)}
        aria-pressed={isWhole}
        aria-label={t("wholePhoto")}
        className={`block w-full overflow-hidden ${height}`}
      >
        {photo}
      </button>
    </div>
  );
}
