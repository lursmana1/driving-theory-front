type PlanRingProps = {
  done: number;
  total: number;
  /** Read by screen readers instead of the two bare numbers. */
  label: string;
};

/** Days-done ring for the plan hero (light strokes on the `hero` fill). */
export function PlanRing({ done, total, label }: PlanRingProps) {
  const share = total > 0 ? Math.min(1, done / total) : 0;
  const radius = 42;
  const circumference = 2 * Math.PI * radius;

  return (
    <div
      role="img"
      aria-label={label}
      className="relative h-20 w-20 shrink-0 sm:h-24 sm:w-24"
    >
      <svg
        className="h-full w-full -rotate-90"
        viewBox="0 0 100 100"
        aria-hidden
      >
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          className="stroke-on-hero/20"
          strokeWidth="9"
        />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          className="stroke-on-hero transition-all duration-700 motion-reduce:transition-none"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - share)}
        />
      </svg>
      <div
        aria-hidden
        className="absolute inset-0 flex items-center justify-center"
      >
        <p className="flex items-baseline gap-0.5 leading-none">
          <span className="text-lg font-bold tabular-nums sm:text-xl">
            {done}
          </span>
          <span className="text-xs tabular-nums text-on-hero/75">/{total}</span>
        </p>
      </div>
    </div>
  );
}
