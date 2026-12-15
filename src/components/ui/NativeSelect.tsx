"use client";

export type SelectOption<V extends string | number> = { value: V; label: string };

type NativeSelectProps<V extends string | number> = {
  value: V;
  options: SelectOption<V>[];
  onChange: (value: V) => void;
  id?: string;
  /** Needed when no `<label htmlFor={id}>` names the select. */
  ariaLabel?: string;
  /** md = 40 px, lg = 48 px */
  size?: "md" | "lg";
  className?: string;
  /**
   * Custom look for the closed box (e.g. icon + name + count). The real `<select>` sits on top,
   * invisible, so taps still open the system picker and keyboard / screen readers use it.
   */
  face?: React.ReactNode;
  /** 12 px text inset instead of antd's default 11 px (the tickets topic select had a custom one). */
  wideInset?: boolean;
};

/** Height and corner per size: 40 px gets the small corner (16 px would make it a pill). */
const SIZE_CLASS = {
  md: "h-10 rounded-control-sm",
  lg: "h-12 rounded-control",
} satisfies Record<NonNullable<NativeSelectProps<string>["size"]>, string>;

/**
 * The browser's own `<select>`, styled to match the antd Select it replaced (control radius,
 * 11 px inset, 16 px text, antd's 12 px down arrow in `fg-faint`). No JS library and no
 * late-loading styles, so no layout shift; phones get the system picker.
 */
export default function NativeSelect<V extends string | number>({
  value,
  options,
  onChange,
  id,
  ariaLabel,
  size = "lg",
  className = "",
  face,
  wideInset = false,
}: NativeSelectProps<V>) {
  const inset = wideInset ? "pl-3" : "pl-2.75";
  return (
    <div
      className={`relative w-full min-w-0 border border-line bg-surface text-base text-fg transition hover:border-accent has-[select:focus-visible]:border-accent has-[select:focus-visible]:outline-2 has-[select:focus-visible]:outline-offset-2 has-[select:focus-visible]:outline-accent ${SIZE_CLASS[size]} ${className}`}
    >
      {face ? (
        <div aria-hidden className={`pointer-events-none absolute inset-0 flex min-w-0 items-center pr-8 ${inset}`}>
          {face}
        </div>
      ) : null}
      <select
        id={id}
        aria-label={ariaLabel}
        value={String(value)}
        onChange={(e) => {
          const picked = options.find((o) => String(o.value) === e.target.value);
          if (picked) onChange(picked.value);
        }}
        className={`absolute inset-0 h-full w-full min-w-0 cursor-pointer appearance-none truncate bg-transparent pr-8 text-base text-fg focus-visible:outline-none ${inset} ${
          face ? "opacity-0" : ""
        }`}
      >
        {options.map((o) => (
          <option key={String(o.value)} value={String(o.value)}>
            {o.label}
          </option>
        ))}
      </select>
      {/* antd's DownOutlined */}
      <svg
        aria-hidden
        viewBox="64 64 896 896"
        width={12}
        height={12}
        fill="currentColor"
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-fg-faint"
      >
        <path d="M884 256h-75c-5.1 0-9.9 2.5-12.9 6.6L512 654.2 227.9 262.6c-3-4.1-7.8-6.6-12.9-6.6h-75c-6.5 0-10.3 7.4-6.5 12.7l352.6 486.1c12.8 17.6 39 17.6 51.7 0l352.6-486.1c3.9-5.3.1-12.7-6.4-12.7z" />
      </svg>
    </div>
  );
}
