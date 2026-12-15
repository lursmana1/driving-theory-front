import type { YardMap as YardMapData } from "@/data/yardExam/yardMaps";
import type { YardOrderStepData } from "./YardOrderSteps";
import YardPlan from "./YardPlan";

type Props = {
  map: YardMapData;
  /** The yard's elements in driving order; the plan and the list number them the same way. */
  steps: YardOrderStepData[];
  /** Accessible name of the drawing. */
  title: string;
  startLabel: string;
};

/**
 * One exam yard: our plan of it with the numbered list beside. Server component.
 */
export default function YardMap({ map, steps, title, startLabel }: Props) {
  return (
    <figure className="flex flex-col items-center gap-5 rounded-card border border-line bg-surface p-4 sm:flex-row sm:items-start sm:gap-8 sm:p-6">
      <YardPlan
        map={map}
        steps={steps}
        title={title}
        startLabel={startLabel}
        className="h-auto w-full max-w-80 shrink-0"
      />
      <figcaption className="flex flex-col gap-4">
        <ol className="flex flex-col gap-3">
          {steps.map((step, index) => (
            <li key={step.id} className="flex items-center gap-3">
              <span
                aria-hidden
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-on-accent"
              >
                {index + 1}
              </span>
              <span className="font-georgian text-body font-semibold text-fg">
                {step.label}
              </span>
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
