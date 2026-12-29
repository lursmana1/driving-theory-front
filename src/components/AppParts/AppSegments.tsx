"use client";

import { useId } from "react";
import { LineIcon, type LineIconName } from "@/components/Icon/LineIcon";

type AppSegmentsProps<T extends string> = {
  /** What is chosen here, for screen readers. */
  label: string;
  options: readonly { value: T; label: string; icon?: LineIconName }[];
  /** Null: not known yet, nothing is marked. */
  value: T | null;
  onChange: (value: T) => void;
};

/** One of two or three, all in sight. It works at once, without a „save“. */
export function AppSegments<T extends string>({
  label,
  options,
  value,
  onChange,
}: AppSegmentsProps<T>) {
  const name = useId();
  return (
    <fieldset className="flex rounded-control bg-surface-strong p-1">
      <legend className="sr-only">{label}</legend>
      {options.map((option) => (
        // `relative` because of the hidden input: it would stretch the page otherwise.
        <label
          key={option.value}
          className="relative flex min-h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-panel px-1 text-sm font-semibold text-fg-muted transition-colors has-checked:bg-accent has-checked:text-on-accent has-focus-visible:ring-2 has-focus-visible:ring-accent has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-canvas"
        >
          <input
            type="radio"
            name={name}
            checked={option.value === value}
            onChange={() => onChange(option.value)}
            className="sr-only"
          />
          {option.icon && (
            <LineIcon name={option.icon} className="h-4.5 w-4.5 shrink-0" />
          )}
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}
