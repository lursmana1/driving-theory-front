import type { LessonCard } from "@/lib/types/studyPlan";

const SIZE = {
  /** The next lesson: its signs are what you see first. */
  lg: { max: 4, px: 56, className: "h-14 w-14" },
  sm: { max: 3, px: 28, className: "h-7 w-7" },
} as const;

type PlanLessonPreviewProps = {
  cards: readonly LessonCard[];
  size: keyof typeof SIZE;
};

/** What a lesson teaches: its signs as pictures. A lesson of rules without pictures names them, when it is the next one. */
export function PlanLessonPreview({ cards, size }: PlanLessonPreviewProps) {
  const { max, px, className } = SIZE[size];
  const names = cards.map((card) => card.title).join(", ");
  const signs = cards.filter((card) => card.image).slice(0, max);
  const hidden = cards.length - signs.length;

  if (signs.length === 0) {
    return size === "lg" ? (
      <p className="line-clamp-2 text-sm text-fg-muted">{names}</p>
    ) : null;
  }
  return (
    <div className="flex shrink-0 items-center gap-1.5">
      <span className="sr-only">{names}</span>
      {signs.map((card) => (
        // eslint-disable-next-line @next/next/no-img-element -- static sign SVG
        <img
          key={card.id}
          src={card.image ?? undefined}
          alt=""
          width={px}
          height={px}
          className={`rounded-xs bg-plate object-contain ${className}`}
        />
      ))}
      {hidden > 0 && (
        <span className="text-xs text-fg-subtle" aria-hidden>
          +{hidden}
        </span>
      )}
    </div>
  );
}
