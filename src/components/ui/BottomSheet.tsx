"use client";

import { useEffect, useRef, type ReactNode } from "react";

type BottomSheetProps = {
  /** `alertdialog` for a question that must be answered. */
  role?: "dialog" | "alertdialog";
  /** Ids of the title (and text) inside. */
  labelledBy: string;
  describedBy?: string;
  /** Esc and a tap outside. */
  onClose: () => void;
  children: ReactNode;
};

/**
 * A bottom sheet on phones, a centred dialog from `sm:`. Render it only while it is open: the focus
 * moves to the element marked `data-autofocus` and goes back when the sheet closes.
 */
export function BottomSheet({
  role = "dialog",
  labelledBy,
  describedBy,
  onClose,
  children,
}: BottomSheetProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    panelRef.current
      ?.querySelector<HTMLElement>("[data-autofocus]")
      ?.focus({ preventScroll: true });
    return () => previous?.focus?.({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
      <div
        className="absolute inset-0 bg-fg/40"
        aria-hidden
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role={role}
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        className="relative max-h-[90dvh] w-full max-w-md space-y-4 overflow-y-auto rounded-t-panel bg-surface p-5 pb-safe-sheet shadow-overlay sm:rounded-panel sm:p-6"
      >
        {children}
      </div>
    </div>
  );
}
