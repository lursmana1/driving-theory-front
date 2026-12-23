import type { ReactNode } from "react";
import { LineIcon } from "@/components/Icon/LineIcon";

/** One card around rows that fold (`PlanFold`) and rows that don't, with a thin line between them. */
export function PlanFoldCard({ children }: { children: ReactNode }) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-card border border-line bg-surface shadow-card">
      {children}
    </div>
  );
}

type PlanFoldProps = {
  title: string;
  /** Small status light before the count. */
  light?: ReactNode;
  /** Short progress next to the title ("5 / 7"), so the folded line still says something. */
  count: string;
  children: ReactNode;
};

/** A row that folds to one line, so a long plan stays short on a phone (the browser's own `details`). */
export function PlanFold({ title, light, count, children }: PlanFoldProps) {
  return (
    <details className="group/fold">
      {/* border-line also while closed: set only on open, transition-colors fades it in from the text colour (a flash). */}
      <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 border-line bg-surface-muted px-4 text-sm transition-colors group-open/fold:border-b hover:bg-surface-sunken focus-visible:-outline-offset-2 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1 font-semibold text-fg">{title}</span>
        {light}
        <span className="shrink-0 tabular-nums text-fg-muted">{count}</span>
        <LineIcon
          name="chevronDown"
          className="h-5 w-5 shrink-0 text-fg-subtle transition-transform group-open/fold:rotate-180 motion-reduce:transition-none"
        />
      </summary>
      {children}
    </details>
  );
}
