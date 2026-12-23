import type { ReactNode } from "react";

const TONE = {
  /** The day to drive now: a blue direction board. */
  go: "bg-hero",
  /** Behind you: a green one. */
  done: "bg-hero-done",
} as const;

/** The board's light button; callers add the text colour of their board. Smaller text on phones: „შეცდომების გასწორება (10)“ has to fit one line. */
export const boardButtonClass =
  "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-control bg-on-hero px-3 text-sm font-semibold transition-opacity hover:opacity-90 sm:w-auto sm:px-6 sm:text-base";

type PlanBoardProps = {
  tone: keyof typeof TONE;
  /** The heading element, so each page keeps its own level (h1 / h2). */
  title: ReactNode;
  /** Small plate in the corner, where a real board has the road number. */
  plate?: string;
  /** One line under the title. */
  note?: ReactNode;
  /** What the board lists (`PlanTopicList`). */
  children?: ReactNode;
  action?: ReactNode;
  /** Phones have the action in the bar at the bottom of the screen (`PlanStickyBar`) instead. */
  actionInBar?: boolean;
  /** The road and what stands next to it, along the bottom edge. */
  footer: ReactNode;
};

/**
 * The plan's one strong element, drawn like a direction board (solid board,
 * white line inside the edge, as the landing's closing block): where you are,
 * what is ahead, one button, and the road along the bottom.
 */
export function PlanBoard({
  tone,
  title,
  plate,
  note,
  children,
  action,
  actionInBar = false,
  footer,
}: PlanBoardProps) {
  return (
    <section className={`rounded-panel p-1.5 text-on-hero ${TONE[tone]}`}>
      <div className="relative space-y-5 rounded-card border-2 border-on-hero p-4 sm:p-6">
        {plate && (
          <p className="absolute top-4 right-4 rounded-xs border border-on-hero px-2 py-0.5 text-sm font-bold sm:top-6 sm:right-6">
            {plate}
          </p>
        )}
        {/* Desktop: the day and its button on the left, the list on the right. */}
        <div className="grid gap-4 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-5">
          <div className="space-y-1">
            <div className={plate ? "pr-20 lg:pr-0" : ""}>{title}</div>
            {note && <div className="text-sm sm:text-base">{note}</div>}
          </div>
          {children && (
            <div
              className={`lg:col-start-2 lg:row-span-2 lg:row-start-1 ${plate ? "lg:pr-24" : ""}`}
            >
              {children}
            </div>
          )}
          {action && (
            <div className={actionInBar ? "hidden lg:block short:block" : ""}>
              {action}
            </div>
          )}
        </div>
        <div className="space-y-2.5">{footer}</div>
      </div>
    </section>
  );
}
