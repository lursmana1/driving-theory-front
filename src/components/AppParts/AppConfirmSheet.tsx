import BottomSheet from "@/components/ui/BottomSheet";
import { examCtaPillBase } from "@/layoutComponents/Header/headerStyles";

type AppConfirmSheetProps = {
  open: boolean;
  title: string;
  text: string;
  /** The safe choice; also Android's back button and a tap outside. */
  stay: { label: string; onClick: () => void };
  leave: { label: string; onClick: () => void };
  /** For the grab bar. */
  closeLabel: string;
};

/** Asks before something is lost. */
export function AppConfirmSheet({
  open,
  title,
  text,
  stay,
  leave,
  closeLabel,
}: AppConfirmSheetProps) {
  return (
    <BottomSheet
      open={open}
      onClose={stay.onClick}
      label={title}
      closeLabel={closeLabel}
      dimmed
    >
      <div className="flex flex-col gap-2 px-4 pb-safe-sheet">
        <h2 className="text-lg font-bold">{title}</h2>
        <p className="mb-3 text-body leading-snug text-fg-muted">{text}</p>
        <button
          type="button"
          onClick={stay.onClick}
          className={`h-12 active:scale-98 ${examCtaPillBase}`}
        >
          {stay.label}
        </button>
        <button
          type="button"
          onClick={leave.onClick}
          className="h-12 rounded-control bg-surface-strong font-semibold text-danger active:scale-98"
        >
          {leave.label}
        </button>
      </div>
    </BottomSheet>
  );
}
