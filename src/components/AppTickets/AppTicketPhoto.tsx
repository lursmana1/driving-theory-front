import { AppPhoto } from "@/components/AppParts/AppPhoto";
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

/** A ticket's photo; one with a live scene has its button on the empty strip that the others lose (`AppPhoto`). */
export function AppTicketPhoto({
  questionId,
  src,
  alt,
  answered,
}: AppTicketPhotoProps) {
  if (!(questionId in LIVE_TICKETS)) return <AppPhoto src={src} alt={alt} />;

  return (
    <div className="@container">
      {/* The padding is for the scene's controls, which open under the photo. */}
      <div className="relative px-4">
        <LiveTicketPhoto
          questionId={questionId}
          answered={answered}
          early
          onStrip={ticketPhotoShape(src) === "road"}
        >
          <div className="-mx-4 overflow-hidden">
            <QuestionImage src={src} alt={alt} className="scale-102" priority />
          </div>
        </LiveTicketPhoto>
      </div>
    </div>
  );
}
