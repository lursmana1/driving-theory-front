import { subjectSign } from "@/CONSTS/subjectSigns";
import { LineIcon } from "@/components/Icon/LineIcon";

const SIZE = {
  /** On a board: a white plate, as on a real direction board. */
  plate: {
    box: "h-9 w-9 bg-on-hero text-hero",
    picture: "h-7 w-7",
    icon: "h-5 w-5",
    px: 28,
  },
  /** In a row of the app's day. */
  tile: {
    box: "h-11 w-11 bg-plate text-hero",
    picture: "h-9 w-9",
    icon: "h-6 w-6",
    px: 36,
  },
  /** In a row of the road. */
  row: {
    box: "h-7 w-7 bg-plate text-hero",
    picture: "h-6 w-6",
    icon: "h-4 w-4",
    px: 24,
  },
} as const;

type PlanTopicSignProps = {
  subjectId: number;
  size?: keyof typeof SIZE;
  /** A topic of a day that is still closed. */
  faded?: boolean;
};

/** The road sign that stands for a topic (`subjectSign`); a book when none fits. The topic's name is always next to it or read out. */
export function PlanTopicSign({
  subjectId,
  size = "plate",
  faded = false,
}: PlanTopicSignProps) {
  const sign = subjectSign(subjectId);
  const { box, picture, icon, px } = SIZE[size];
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-xs ${box} ${faded ? "opacity-50 grayscale" : ""}`}
      aria-hidden
    >
      {sign ? (
        // eslint-disable-next-line @next/next/no-img-element -- static sign SVG
        <img
          src={sign}
          alt=""
          width={px}
          height={px}
          className={`object-contain ${picture}`}
        />
      ) : (
        <LineIcon name="book" className={icon} />
      )}
    </span>
  );
}
