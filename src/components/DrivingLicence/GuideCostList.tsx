/** One price line; `note` explains what the amount is made of. */
export type GuideCostRow = {
  key: string;
  label: string;
  note?: string;
  amount: string;
};

type Props = {
  rows: GuideCostRow[];
  /** Bold last line (the first-try total); left out for lists that don't add up. */
  total?: { label: string; amount: string };
};

/** A price list with the amounts lined up on the right, so the prices can be compared at a glance. */
export default function GuideCostList({ rows, total }: Props) {
  return (
    <dl className="mt-3 divide-y divide-line text-sm sm:text-body">
      {rows.map((row) => (
        <div
          key={row.key}
          className="flex items-baseline justify-between gap-4 py-3"
        >
          <dt className="text-fg">
            {row.label}
            {row.note && (
              <span className="mt-0.5 block text-sm text-fg-subtle">
                {row.note}
              </span>
            )}
          </dt>
          <dd className="shrink-0 font-semibold tabular-nums text-fg">
            {row.amount}
          </dd>
        </div>
      ))}
      {total && (
        <div className="flex items-baseline justify-between gap-4 py-3 font-bold text-fg">
          <dt>{total.label}</dt>
          <dd className="shrink-0 tabular-nums">{total.amount}</dd>
        </div>
      )}
    </dl>
  );
}
