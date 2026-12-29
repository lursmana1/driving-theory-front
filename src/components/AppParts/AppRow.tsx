import { LineIcon } from "@/components/Icon/LineIcon";
import { Link } from "@/i18n/navigation";

type AppRowProps = {
  label: string;
  /** The current choice or a short state, before the arrow. */
  value?: string;
} & (
  | { href: string }
  | {
      onClick: () => void;
      /** A sheet opens, not another screen. */
      opensSheet?: boolean;
    }
);

/** „საკითხები … ყველა საკითხი ›“: one line across the screen that leads on. */
export function AppRow({ label, value, ...target }: AppRowProps) {
  const className =
    "flex min-h-13 w-full items-center gap-2 px-4 text-left text-body active:bg-surface-sunken";
  const content = (
    <>
      <span className="text-fg-muted">{label}</span>
      <span className="ml-auto text-right font-semibold">{value}</span>
      <LineIcon
        name="chevronDown"
        className="h-4.5 w-4.5 shrink-0 -rotate-90 text-fg-muted"
      />
    </>
  );

  if ("href" in target) {
    return (
      <Link href={target.href} className={className}>
        {content}
      </Link>
    );
  }
  return (
    <button
      type="button"
      onClick={target.onClick}
      aria-haspopup={target.opensSheet ? "dialog" : undefined}
      className={className}
    >
      {content}
    </button>
  );
}
