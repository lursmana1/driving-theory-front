"use client";

import { useEffect, useRef, type ReactNode, type SyntheticEvent } from "react";
import { useTranslations } from "next-intl";
import { AppCloseButton, AppScreenTop } from "./AppScreen";

type AppDialogScreenProps = {
  title: string;
  /** Which of the tickets inside is open. */
  place: { number: number; total: number };
  onClose: () => void;
  children: ReactNode;
};

/**
 * A few tickets over a result. A native modal `<dialog>`, so that Android's back button closes it and not the screen
 * under it. Mount it to open it.
 */
export function AppDialogScreen({
  title,
  place,
  onClose,
  children,
}: AppDialogScreenProps) {
  const t = useTranslations("AppTickets");
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => dialogRef.current?.showModal(), []);

  // React also passes on the close of the explanation, a dialog inside this one.
  const closeSelf = (e: SyntheticEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      onClose={closeSelf}
      className="stage-as-page fixed inset-0 mx-auto h-dvh max-h-none w-full max-w-2xl animate-app-page flex-col overflow-hidden bg-canvas font-georgian text-fg open:flex"
    >
      <AppScreenTop>
        <AppCloseButton label={t("close")} onClick={onClose} />
        <h2 className="-ml-2 line-clamp-2 min-w-0 flex-1 text-body leading-tight font-bold">
          {title}
        </h2>
        <p className="shrink-0 font-semibold tabular-nums">
          {t("counter", place)}
        </p>
      </AppScreenTop>
      {children}
    </dialog>
  );
}
