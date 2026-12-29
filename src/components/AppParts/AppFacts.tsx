type AppFact = { value: number; unit: string };

/** Big numbers with their unit under them: what an exam or a plan asks for. */
export function AppFacts({ facts }: { facts: readonly AppFact[] }) {
  return (
    <dl className="flex gap-8 px-4 py-4.5">
      {facts.map(({ value, unit }) => (
        <div key={unit} className="flex flex-col-reverse justify-end">
          <dt className="mt-0.5 text-sm text-fg-muted">{unit}</dt>
          <dd className="text-5xl leading-none font-bold tabular-nums">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
