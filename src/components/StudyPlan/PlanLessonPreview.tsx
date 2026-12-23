import type { LessonCard } from "@/lib/types/studyPlan";

/** Signs shown before "+n": what fits one line of a 320 px phone. */
const MAX_SIGNS = 4;

/** What a lesson teaches, instead of "1/8": its signs as pictures, or the names of its rules. */
export function PlanLessonPreview({ cards }: { cards: readonly LessonCard[] }) {
  const names = cards.map((card) => card.title).join(", ");
  const signs = cards.filter((card) => card.image);
  if (signs.length === 0) {
    return (
      <p className="mt-0.5 line-clamp-1 text-xs text-fg-subtle">{names}</p>
    );
  }
  const hidden = cards.length - Math.min(signs.length, MAX_SIGNS);
  return (
    <div className="mt-1.5 flex items-center gap-1.5">
      <span className="sr-only">{names}</span>
      {signs.slice(0, MAX_SIGNS).map((card) => (
        // eslint-disable-next-line @next/next/no-img-element -- static sign SVG
        <img
          key={card.id}
          src={card.image ?? undefined}
          alt=""
          width={28}
          height={28}
          className="h-7 w-7 object-contain"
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
