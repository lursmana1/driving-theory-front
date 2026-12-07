"use client";

import { LineIcon, type LineIconName } from "@/components/Icon/LineIcon";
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
    <main className="section py-6 font-georgian sm:py-8">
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

/** Back control, a small eyebrow and the step's title as the page heading. */
export function PlanStepHeader({
  backLabel,
  onBack,
  icon,
  eyebrow,
  title,
  headingRef,
}: {
  backLabel: string;
  onBack: () => void;
  icon: LineIconName;
  eyebrow: string;
  title: string;
  headingRef: React.Ref<HTMLHeadingElement>;
}) {
  return (
    <div className="space-y-2">
      <PlanBackButton onClick={onBack}>{backLabel}</PlanBackButton>
      <div className="space-y-1">
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
          <LineIcon name={icon} className="h-4 w-4" />
          {eyebrow}
        </p>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="text-xl font-bold leading-snug text-fg outline-none sm:text-2xl"
        >
          {title}
        </h1>
      </div>
    </div>
  );
}
