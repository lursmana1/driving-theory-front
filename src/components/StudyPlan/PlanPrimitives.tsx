"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  examCtaPillBase,
  outlinePillBase,
} from "@/layoutComponents/Header/headerStyles";
import { LineIcon } from "@/components/Icon/LineIcon";

const backClass =
  "-ml-2 inline-flex h-11 items-center gap-1.5 rounded-control pr-3 pl-2 text-sm font-medium text-fg-muted transition-colors hover:bg-surface-muted hover:text-fg";

/** The plan's back control: a 44 px target, a link or a button. */
export function PlanBackButton({
  href,
  onClick,
  children,
}: {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  const content = (
    <>
      <LineIcon name="arrowLeft" className="h-5 w-5" />
      {children}
    </>
  );
  return href ? (
    <Link href={href} className={backClass}>
      {content}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={backClass}>
      {content}
    </button>
  );
}

type PlanConfirmSheetProps = {
  open: boolean;
  title: string;
  body: string;
  /** Safe choice, gets the focus (and Esc / backdrop). */
  stayLabel: string;
  leaveLabel: string;
  onStay: () => void;
  onLeave: () => void;
};

/**
 * In-page confirm (never `window.confirm`, which blocks the tab): a bottom
 * sheet on phones, a centred dialog from `sm:`.
 */
export function PlanConfirmSheet({
  open,
  title,
  body,
  stayLabel,
  leaveLabel,
  onStay,
  onLeave,
}: PlanConfirmSheetProps) {
  const stayRef = useRef<HTMLButtonElement>(null);
  const leaveRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    stayRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onStay();
      if (e.key !== "Tab") return;
      // Modal: Tab moves between its two buttons, never to the page behind.
      e.preventDefault();
      const onStayButton = document.activeElement === stayRef.current;
      (onStayButton ? leaveRef : stayRef).current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previous?.focus?.({ preventScroll: true });
    };
  }, [open, onStay]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
      <div className="absolute inset-0 bg-fg/40" aria-hidden onClick={onStay} />
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="plan-confirm-title"
        aria-describedby="plan-confirm-body"
        className="relative w-full max-w-md space-y-4 rounded-t-panel bg-surface p-5 pb-safe-sheet shadow-overlay sm:rounded-panel sm:p-6"
      >
        <div className="space-y-1.5">
          <h2 id="plan-confirm-title" className="text-lg font-bold text-fg">
            {title}
          </h2>
          <p id="plan-confirm-body" className="text-sm text-fg-muted">
            {body}
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row-reverse">
          <button
            ref={stayRef}
            type="button"
            onClick={onStay}
            className={`h-12 px-6 text-base sm:h-11 sm:text-sm ${examCtaPillBase}`}
          >
            {stayLabel}
          </button>
          <button
            ref={leaveRef}
            type="button"
            onClick={onLeave}
            className={`h-12 px-6 text-danger sm:h-11 ${outlinePillBase}`}
          >
            {leaveLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

/** Big number over a small label (picker summary, day test intro). */
export function PlanStat({
  value,
  label,
}: {
  value: React.ReactNode;
  label: string;
}) {
  return (
    <div className="rounded-card bg-surface-muted px-1 py-3 text-center sm:px-3">
      <p className="text-2xl font-bold tabular-nums text-fg">{value}</p>
      <p className="text-2xs text-fg-subtle">{label}</p>
    </div>
  );
}

/** A short muted note under the plan summary (picker hints). */
export function PlanNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-card bg-surface-muted px-3 py-2 text-sm text-fg-muted">
      {children}
    </p>
  );
}

type PlanProgressBarProps = {
  value: number;
  max: number;
  /** `light`: light bar on the plan hero (`hero` fill). */
  tone?: "accent" | "success" | "light";
  className?: string;
  /** Accessible name. Without it the bar is decorative (a text next to it says the same). */
  label?: string;
};

/** Thin progress bar (answered questions, finished steps). */
export function PlanProgressBar({
  value,
  max,
  tone = "accent",
  className = "h-1.5",
  label,
}: PlanProgressBarProps) {
  const share = max > 0 ? Math.min(1, value / max) : 0;
  const a11y = label
    ? {
        role: "progressbar",
        "aria-label": label,
        "aria-valuemin": 0,
        "aria-valuemax": max,
        "aria-valuenow": Math.min(value, max),
      }
    : { "aria-hidden": true };
  return (
    <div
      {...a11y}
      className={`overflow-hidden rounded-full ${
        tone === "light" ? "bg-on-hero/20" : "bg-surface-sunken"
      } ${className}`}
    >
      <div
        className={`h-full rounded-full transition-all motion-reduce:transition-none ${
          tone === "success"
            ? "bg-success"
            : tone === "light"
              ? "bg-on-hero"
              : "bg-accent"
        }`}
        style={{ width: `${share * 100}%` }}
      />
    </div>
  );
}

/**
 * Phone-only action bar pinned to the bottom (safe-area aware), so the day's
 * primary action stays reachable while the list scrolls. Pages that show it
 * add bottom padding (`pb-28`) so nothing hides behind it. Not on a phone held
 * sideways (`short:`): there it would cover a third of the screen, so those
 * pages show the action in place.
 */
export function PlanStickyBar({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed inset-x-0 bottom-(--app-tab-bar) z-40 border-t border-line bg-surface/95 px-4 pt-3 pb-safe-bar shadow-overlay backdrop-blur lg:hidden short:hidden">
      <div className="mx-auto max-w-xl">{children}</div>
    </div>
  );
}

/**
 * "Next" of a lesson or a round. Below `lg` it sticks to the bottom of the screen: a card's text or an answered ticket
 * is taller than a phone, and the learner taps it 20–40 times a day. In place on a phone held sideways (`short:`).
 */
export function PlanNextButton({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <div className="sticky bottom-0 z-30 flex justify-end bg-canvas/95 pt-3 pb-safe-bar lg:static lg:bg-transparent lg:p-0 short:static short:bg-transparent">
      <button
        type="button"
        onClick={onClick}
        className={`inline-flex h-12 w-full items-center justify-center gap-2 px-7 text-base shadow-raised sm:w-auto ${examCtaPillBase}`}
      >
        {label}
        <LineIcon name="arrowRight" className="h-5 w-5" />
      </button>
    </div>
  );
}

/** "Could not load the plan" + retry. */
export function PlanLoadError({
  onRetry,
  className = "",
}: {
  onRetry: () => void;
  className?: string;
}) {
  const t = useTranslations("StudyPlan");
  return (
    <div className={`space-y-3 text-center ${className}`}>
      <p className="text-sm text-danger">{t("error")}</p>
      <button
        type="button"
        onClick={onRetry}
        className={`h-11 w-full px-5 text-sm sm:w-auto ${examCtaPillBase}`}
      >
        {t("retry")}
      </button>
    </div>
  );
}

/**
 * Days that started fresh because their tickets changed (`usePlanSync`).
 * Shown once, while the page is open.
 */
export function PlanUpdatedNotice({
  days,
  className = "",
}: {
  /** 0-based day indexes. */
  days: readonly number[];
  className?: string;
}) {
  const t = useTranslations("StudyPlan");
  if (days.length === 0) return null;
  return (
    <p
      role="status"
      className={`rounded-card border border-line bg-surface-muted px-4 py-3 text-sm text-fg-muted installed:border-0 ${className}`}
    >
      {t("daysUpdated", {
        count: days.length,
        days: days.map((d) => d + 1).join(", "),
      })}
    </p>
  );
}

/** A step that opened where the user stopped last time, with a way back to its start. */
export function PlanResumeNotice({ onRestart }: { onRestart: () => void }) {
  const t = useTranslations("StudyPlan");
  return (
    <p
      role="status"
      className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-card bg-surface-muted px-3 py-2 text-sm text-fg-muted"
    >
      <span>{t("stepResumed")}</span>
      <button
        type="button"
        onClick={onRestart}
        className="hit-area font-medium text-accent hover:underline"
      >
        {t("stepRestart")}
      </button>
    </p>
  );
}
