import { useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { LiveTicketPhoto } from "@/components/LiveTicket/LiveTicketPhoto";
import QuestionImage from "@/components/QuestionImage/QuestionImage";
import { LIVE_TICKETS } from "@/CONSTS/liveTickets";
import { ticketPhotoShape } from "@/utills/helpers/ticketPhoto";

type AppTicketPhotoProps = {
  questionId: string;
  src: string;
  alt: string;
  answered: boolean;
};

/**
 * A ticket's photo from edge to edge. The bottom 13 % of a road photo is an empty dark strip: a ticket with a live
 * scene has its button there, on the others it is cut off to make room for the answers. A tap shows the whole photo
 * then, because a near car can reach into the strip. The few photos with a car's light in the strip keep it
 * (`ticketPhotoShape`): the light can decide the answer.
 */
export function AppTicketPhoto({
  questionId,
  src,
  alt,
  answered,
}: AppTicketPhotoProps) {
  const hasEmptyStrip = ticketPhotoShape(src) === "road";
  const photo = (
    <QuestionImage src={src} alt={alt} className="scale-102" priority />
  );
  if (!(questionId in LIVE_TICKETS)) {
    if (hasEmptyStrip) return <CutPhoto>{photo}</CutPhoto>;
    return <div className="overflow-hidden">{photo}</div>;
  }

  return (
    <div className="@container">
      {/* The padding is for the scene's controls, which open under the photo. */}
      <div className="relative px-4">
        <LiveTicketPhoto
          questionId={questionId}
          answered={answered}
          early
          onStrip={hasEmptyStrip}
        >
          <div className="-mx-4 overflow-hidden">{photo}</div>
        </LiveTicketPhoto>
      </div>
    </div>
  );
}

function CutPhoto({ children }: { children: ReactNode }) {
  const t = useTranslations("AppTickets");
  const [isWhole, setIsWhole] = useState(false);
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
        {children}
      </button>
    </div>
  );
}
