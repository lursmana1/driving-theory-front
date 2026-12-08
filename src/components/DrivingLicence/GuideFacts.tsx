/** One key fact: a short value people search for, and what it refers to. */
export type GuideFact = { key: string; value: string; label: string };

type Props = { facts: GuideFact[] };

/** Key facts at the top of a guide page, so the most searched answers are visible without scrolling. */
export default function GuideFacts({ facts }: Props) {
  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {facts.map((fact) => (
        <div
          key={fact.key}
          className="flex flex-col-reverse justify-end gap-1 rounded-card border border-line bg-surface p-4"
        >
          <dt className="text-sm leading-5 text-fg-muted">{fact.label}</dt>
          <dd className="font-georgian text-xl font-bold text-fg sm:text-2xl">
            {fact.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
