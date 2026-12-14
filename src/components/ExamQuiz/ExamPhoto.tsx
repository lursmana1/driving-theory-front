import Image from "next/image";
import {
  getQuestionImageSrc,
  QUESTION_IMAGE,
} from "@/utills/helpers/getQuestionImageSrc";
import {
  ticketPhotoShape,
  type TicketPhotoShape,
} from "@/utills/helpers/ticketPhoto";

/** Width / height of the visible part; the photos are 1006 px wide. */
const SHAPE_CLASS = {
  road: "aspect-[1006/464]",
  whole: "aspect-[1006/542]",
  strip: "aspect-[1006/232]",
} satisfies Record<TicketPhotoShape, string>;

type ExamPhotoProps = {
  src: string;
  alt: string;
  className?: string;
};

/**
 * A ticket photo as wide as its place, without the blank bar of the road photos. The scale hides the
 * thin white frame baked into the files.
 */
export default function ExamPhoto({
  src,
  alt,
  className = "",
}: ExamPhotoProps) {
  const resolved = getQuestionImageSrc(src);
  return (
    <div
      className={`relative w-full overflow-hidden bg-surface-sunken ${SHAPE_CLASS[ticketPhotoShape(resolved)]} ${className}`}
    >
      <Image
        src={resolved}
        alt={alt}
        fill
        sizes={QUESTION_IMAGE.sizes}
        priority
        draggable={false}
        className="scale-[1.015] object-cover object-top"
      />
    </div>
  );
}
