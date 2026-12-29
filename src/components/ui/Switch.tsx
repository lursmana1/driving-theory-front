import type { ReactNode } from "react";

type SwitchProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** The text on the left; a tap on it switches too. */
  children: ReactNode;
};

/** A setting that is on or off at once, without a „save“. The label is `relative` because of the hidden input. */
export function Switch({ checked, onChange, children }: SwitchProps) {
  return (
    <label className="relative flex min-h-11 items-center justify-between gap-4">
      <span>{children}</span>
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className="h-7 w-12 shrink-0 rounded-full bg-line-strong p-1 transition-colors peer-checked:bg-accent peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface peer-checked:*:translate-x-5 motion-reduce:transition-none"
      >
        <span className="block h-5 w-5 rounded-full bg-surface transition-transform motion-reduce:transition-none" />
      </span>
    </label>
  );
}
