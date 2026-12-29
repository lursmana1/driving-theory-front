import { outlinePillBase } from "@/layoutComponents/Header/headerStyles";

type AppMessageProps = {
  text: string;
  /** The one thing to do about it, if there is any. */
  action?: { label: string; onClick: () => void };
};

/** In place of the content: it did not load or does not exist. */
export function AppMessage({ text, action }: AppMessageProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
      <p role="alert" className="text-fg-muted">
        {text}
      </p>
      {action && (
        <button
          type="button"
          onClick={action.onClick}
          className={`h-12 px-6 ${outlinePillBase}`}
        >
          {action.label}
        </button>
      )}
    </div>
  );
}

/** The shape of a ticket while it loads: photo, question, three answers. */
export function AppQuestionSkeleton() {
  return (
    <div
      aria-hidden
      className="flex-1 space-y-2 overflow-hidden motion-safe:animate-pulse"
    >
      <div className="aspect-[1006/472] bg-surface-sunken" />
      <div className="space-y-2 px-4 pt-3">
        <div className="mb-4 h-14 rounded-card bg-surface-sunken" />
        <div className="h-12 rounded-control bg-surface-sunken" />
        <div className="h-12 rounded-control bg-surface-sunken" />
        <div className="h-12 rounded-control bg-surface-sunken" />
      </div>
    </div>
  );
}
