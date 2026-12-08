type Props = { steps: string[] };

/** Numbered how-to steps (booking on the agency's site). */
export default function GuideSteps({ steps }: Props) {
  return (
    <ol className="mt-4 flex flex-col gap-3">
      {steps.map((step, i) => (
        <li
          key={step}
          className="flex gap-3 text-sm leading-6 text-fg sm:text-body sm:leading-7"
        >
          <span
            aria-hidden
            className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-bold text-accent"
          >
            {i + 1}
          </span>
          <span>{step}</span>
        </li>
      ))}
    </ol>
  );
}
