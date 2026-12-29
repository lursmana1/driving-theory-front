"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { useSheetDrag } from "@/utills/helpers/hooks/useSheetDrag";

type BottomSheetProps = {
  open: boolean;
  /** Also called for Android's back button, Esc, a tap outside and a pull down. */
  onClose: () => void;
  /** Read out when the sheet opens. */
  label: string;
  /** For the grab bar, which is a button too. */
  closeLabel: string;
  /** Darkens the page: for a sheet that asks for a choice, not for one that explains what is seen behind it. */
  dimmed?: boolean;
  /** Comes a moment later, so that the change on the page behind it is seen first. */
  late?: boolean;
  children: ReactNode;
};

/**
 * A panel from the bottom edge, the phone's way to show something without leaving the screen. A native modal
 * `<dialog>`: it covers the app's bottom bar, keeps the focus inside and closes with Android's back button.
 * The sheet itself never scrolls (a `<dialog>` does by default): long content brings its own scroll area.
 * Keep it mounted and switch `open`, so that it can slide out too (`.bottom-sheet` in globals.css). On its way out it
 * lets taps through to the page.
 */
export default function BottomSheet({
  open,
  onClose,
  label,
  closeLabel,
  dimmed = false,
  late = false,
  children,
}: BottomSheetProps) {
  const sheetRef = useRef<HTMLDialogElement>(null);
  const grabBar = useSheetDrag(sheetRef, onClose);

  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet || sheet.open === open) return;
    if (!open) {
      sheet.close();
      return;
    }
    sheet.showModal();
    // Else the first button in it gets the focus and its ring.
    sheet.focus({ preventScroll: true });
  }, [open]);

  // The content fills the whole sheet, so a tap on the dialog itself is a tap outside.
  const closeOutside = (e: MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <dialog
      ref={sheetRef}
      tabIndex={-1}
      aria-label={label}
      onClose={onClose}
      onClick={closeOutside}
      className={`bottom-sheet fixed top-auto bottom-0 mx-auto max-h-[85dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-panel border-t border-line bg-surface font-georgian text-fg shadow-overlay outline-none not-open:pointer-events-none open:flex ${
        dimmed ? "bottom-sheet-dimmed" : ""
      } ${late ? "open:delay-300" : ""}`}
    >
      <button
        type="button"
        aria-label={closeLabel}
        className="flex h-8 w-full shrink-0 touch-none items-center justify-center"
        {...grabBar}
      >
        <span className="h-1 w-10 rounded-full bg-line-strong" />
      </button>
      <div className="flex min-h-0 flex-1 flex-col">{children}</div>
    </dialog>
  );
}
