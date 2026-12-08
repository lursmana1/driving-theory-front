import { Link } from "@/i18n/navigation";
import { guideLinkChipClass, guideTextClass } from "./classes";

/** One exam stage: what happens, when it can be taken, what it costs, and where to prepare. */
export type GuideStep = {
  key: string;
  title: string;
  text: string;
  when: string;
  cost: string;
  link: { href: string; label: string };
};

type Props = { steps: GuideStep[] };

type RowProps = { step: GuideStep; number: number; isLast: boolean };

function TimelineStep({ step, number, isLast }: RowProps) {
  return (
    <li className="flex gap-4">
      <div aria-hidden className="flex flex-col items-center">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-on-accent">
          {number}
        </span>
        {!isLast && <span className="mt-2 w-px flex-1 bg-line" />}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2 pb-6">
        <h3 className="pt-1 text-base font-bold text-fg">{step.title}</h3>
        <ul className="flex flex-wrap gap-2 text-xs font-semibold">
          <li className="rounded-xs bg-surface-muted px-2 py-1 text-fg-muted">
            {step.when}
          </li>
          <li className="rounded-xs bg-accent-soft px-2 py-1 text-accent">
            {step.cost}
          </li>
        </ul>
        <p className={guideTextClass}>{step.text}</p>
        <Link
          href={step.link.href}
          className={`${guideLinkChipClass} self-start`}
        >
          {step.link.label}
        </Link>
      </div>
    </li>
  );
}

/** The exam stages as a numbered timeline (the GOV.UK "step by step" pattern), each with its time window and cost. */
export default function GuideTimeline({ steps }: Props) {
  return (
    <ol className="mt-5 flex flex-col">
      {steps.map((step, i) => (
        <TimelineStep
          key={step.key}
          step={step}
          number={i + 1}
          isLast={i === steps.length - 1}
        />
      ))}
    </ol>
  );
}
