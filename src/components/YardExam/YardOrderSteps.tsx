import { Link } from "@/i18n/navigation";
import type { YardElementId } from "@/data/yardExam/yards";
import { YARD_EXAM_HREF } from "@/utills/helpers/examYards";
import YardLoopVideo from "./YardLoopVideo";

/** One element in a yard's order: its id (anchor on /yard-exam and the animation's file name) and name. */
export type YardOrderStepData = {
  id: YardElementId;
  label: string;
};

type StepProps = YardOrderStepData & { position: number; rulesLabel: string };

function YardOrderStep({ id, label, position, rulesLabel }: StepProps) {
  return (
    <li className="flex flex-col gap-3 rounded-card border border-line bg-surface p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <span
          aria-hidden
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-base font-bold text-on-accent"
        >
          {position}
        </span>
        <h3 className="font-georgian text-lg font-bold text-fg">{label}</h3>
      </div>
      <div className="overflow-hidden rounded-control border border-line bg-surface-muted">
        <YardLoopVideo gifSrc={`/images/yard-exam/${id}.gif`} title={label} />
      </div>
      <Link
        href={`${YARD_EXAM_HREF}#${id}`}
        className="hit-area self-start text-sm font-semibold text-accent hover:underline"
      >
        {rulesLabel} →
      </Link>
    </li>
  );
}

type Props = {
  steps: YardOrderStepData[];
  /** Text of the link from each step to its points on /yard-exam. */
  rulesLabel: string;
};

/** A yard's six elements in driving order, each with its animation. Server component (the videos are client islands). */
export default function YardOrderSteps({ steps, rulesLabel }: Props) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {steps.map((step, index) => (
        <YardOrderStep
          key={step.id}
          {...step}
          position={index + 1}
          rulesLabel={rulesLabel}
        />
      ))}
    </ol>
  );
}
