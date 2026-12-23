"use client";

import { PlanBackButton } from "./PlanPrimitives";
import { PlanSaveAlert } from "./PlanSaveNotice";

/** The day page's frame (list and open steps alike). */
export function PlanDayPage({
  children,
  className = "space-y-4",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <main className="section py-3 font-georgian sm:py-8">
      <div className={`mx-auto max-w-3xl ${className}`}>
        <PlanSaveAlert />
        {children}
      </div>
    </main>
  );
}

/** Centered frame for the day page's loading errors and dead ends. */
export function PlanDayShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="section flex flex-col items-center gap-4 py-10 text-center font-georgian">
      {children}
    </main>
  );
}

/** Back control and the step's title as the page heading: short, so the ticket under it fits a phone. */
export function PlanStepHeader({
  backLabel,
  onBack,
  title,
  headingRef,
}: {
  backLabel: string;
  onBack: () => void;
  title: string;
  headingRef: React.Ref<HTMLHeadingElement>;
}) {
  return (
    <div className="space-y-1 sm:space-y-2">
      <PlanBackButton onClick={onBack}>{backLabel}</PlanBackButton>
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="text-lg font-bold leading-snug text-fg outline-none sm:text-2xl"
      >
        {title}
      </h1>
    </div>
  );
}
