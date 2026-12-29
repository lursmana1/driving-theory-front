import type { ReactNode } from "react";
import { LineIcon, type LineIconName } from "@/components/Icon/LineIcon";

type AppScreenProps = {
  /** The screen's name for screen readers. */
  title: string;
  /** In the middle of something: the bottom bar goes away (`data-app-full-screen` in globals.css). */
  fullScreen?: boolean;
  children: ReactNode;
};

/** The frame of an app screen: one screen tall above the bottom bar, only its middle part scrolls. */
export function AppScreen({
  title,
  fullScreen = false,
  children,
}: AppScreenProps) {
  return (
    <main
      data-app-full-screen={fullScreen || undefined}
      className="stage-as-page fixed inset-x-0 top-0 bottom-(--app-tab-bar) mx-auto flex max-w-2xl animate-app-page flex-col bg-canvas font-georgian text-fg"
    >
      <h1 className="sr-only">{title}</h1>
      {children}
    </main>
  );
}

/** The slim top row, in place of the website's header. */
export function AppScreenTop({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-13 shrink-0 items-center gap-3 px-4 select-none">
      {children}
    </div>
  );
}

type AppTopButtonProps = { label: string; onClick: () => void };

/** The ✕ at the start of the top row. */
export function AppCloseButton(props: AppTopButtonProps) {
  return <TopButton icon="x" {...props} />;
}

/** The ← at the start of the top row: back to the list this screen came from. */
export function AppBackButton(props: AppTopButtonProps) {
  return <TopButton icon="arrowLeft" {...props} />;
}

function TopButton({
  icon,
  label,
  onClick,
}: AppTopButtonProps & { icon: LineIconName }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="-ml-3 flex h-11 w-11 shrink-0 items-center justify-center"
    >
      <LineIcon name={icon} className="h-5.5 w-5.5" />
    </button>
  );
}
