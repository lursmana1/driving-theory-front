import type { AppSign } from "@/lib/types/signs";

type AppSignRowProps = {
  sign: AppSign;
  /** Under the name: where a found sign is from. */
  note?: string;
  onOpen: () => void;
};

/** A sign across the screen: its picture and its whole name. */
export function AppSignRow({ sign, note, onOpen }: AppSignRowProps) {
  const { slug, name, image } = sign;
  return (
    <li>
      <button
        type="button"
        data-row={slug}
        onClick={onOpen}
        className="flex min-h-21 w-full items-center gap-4 px-4 py-2.5 text-left active:bg-surface-sunken"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- static sign SVG */}
        <img
          src={image}
          alt=""
          width={72}
          height={64}
          loading="lazy"
          className="h-16 w-18 shrink-0 object-contain"
        />
        <span className="min-w-0 flex-1 text-body leading-snug font-semibold">
          {name}
          {note && (
            <span className="mt-0.5 block text-xs font-normal text-fg-muted">
              {note}
            </span>
          )}
        </span>
      </button>
    </li>
  );
}

/** A road marking: its name says nothing, so the picture gets the room. */
export function AppMarkingTile({
  sign,
  onOpen,
}: Omit<AppSignRowProps, "note">) {
  const { slug, name, image } = sign;
  return (
    <li>
      <button
        type="button"
        data-row={slug}
        onClick={onOpen}
        className="block w-full text-left transition duration-100 active:scale-98 active:opacity-80"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- static marking SVG */}
        <img
          src={image}
          alt=""
          width={160}
          height={80}
          loading="lazy"
          className="aspect-2/1 w-full rounded-xs object-cover"
        />
        <span className="mt-1.5 block text-sm font-semibold">{name}</span>
      </button>
    </li>
  );
}
