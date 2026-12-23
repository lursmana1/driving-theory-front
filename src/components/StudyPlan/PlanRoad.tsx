/** Gap between dashes as a share of the whole line, so it looks the same for 5 dashes and for 15. */
const GAP = 0.02;
/** Many dashes: never more than this share of a unit, or the gaps would eat the dashes. */
const MAX_GAP = 0.32;

const TONE = {
  accent: { done: "stroke-accent", left: "stroke-surface-strong" },
  success: { done: "stroke-success", left: "stroke-surface-strong" },
  /** On the boards (`PlanBoard`). */
  board: { done: "stroke-on-hero", left: "stroke-on-hero/30" },
} as const;

type PlanRoadProps = {
  /** Dashes already driven: days of the plan, or steps of a day. */
  done: number;
  total: number;
  tone: keyof typeof TONE;
  /** Read by screen readers instead of the dashes. */
  label: string;
};

/** Progress drawn as the road's centre line: one dash per day (or per step). One dash alone says nothing: not drawn. */
export function PlanRoad({ done, total, tone, label }: PlanRoadProps) {
  if (total < 2) return null;
  const gap = Math.min(total * GAP, MAX_GAP);
  /** Half a gap: cut off at both ends, so the road lines up with the text around it. */
  const inset = gap / 2;
  const dashes = (from: number, to: number, className: string) =>
    to > from && (
      <line
        x1={from + inset}
        x2={to - inset}
        y1={0.5}
        y2={0.5}
        strokeWidth={1}
        strokeDasharray={`${1 - gap} ${gap}`}
        className={className}
      />
    );

  return (
    <svg
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={done}
      viewBox={`${inset} 0 ${total - gap} 1`}
      preserveAspectRatio="none"
      className="block h-1.5 w-full"
    >
      {dashes(0, done, TONE[tone].done)}
      {dashes(done, total, TONE[tone].left)}
    </svg>
  );
}
