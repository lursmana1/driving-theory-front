import Image from "next/image";
import { subjectSign } from "@/CONSTS/subjectSigns";

/** One well-known sign of six groups (subject ids): crossing, give way, no overtaking, roundabout, pedestrians, speed. */
const SIGN_SUBJECTS = [21, 4, 16, 6, 7, 17];

/** The exam's question numbers after a few answers, in the exam's own colours. */
const EXAM_ANSWERS = [
  "correct",
  "correct",
  "wrong",
  "correct",
  "open",
  "open",
] as const;

const ANSWER_CLASS = {
  correct: "border-stage-success bg-success text-on-accent",
  wrong: "border-stage-danger bg-danger text-on-accent",
  open: "border-stage-line text-stage-fg/80",
} satisfies Record<(typeof EXAM_ANSWERS)[number], string>;

/** A corner of the exam screen. */
export function ExamPicture() {
  return (
    <div className="grid h-full grid-cols-3 content-center justify-items-center gap-2 bg-stage px-3">
      {EXAM_ANSWERS.map((answer, index) => (
        <span
          key={index}
          className={`flex h-8 w-8 items-center justify-center rounded-control-sm border text-sm font-semibold tabular-nums ${ANSWER_CLASS[answer]}`}
        >
          {index + 1}
        </span>
      ))}
    </div>
  );
}

/** The photo of a real ticket. */
export function TicketPicture() {
  return (
    <Image
      src="/ticket_media/new/ticketIMG-13.jpg"
      alt=""
      fill
      priority
      sizes="(min-width: 640px) 384px, 256px"
      className="object-cover"
    />
  );
}

/** Real signs, two rows of three. */
export function SignsPicture() {
  return (
    <div className="grid h-full grid-cols-3 content-center gap-2 px-3">
      {SIGN_SUBJECTS.map((subjectId) => {
        const sign = subjectSign(subjectId);
        return (
          sign && (
            <div key={subjectId} className="relative aspect-square">
              <Image
                src={sign}
                alt=""
                fill
                unoptimized
                className="object-contain"
              />
            </div>
          )
        );
      })}
    </div>
  );
}
