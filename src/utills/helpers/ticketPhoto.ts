/**
 * `road`: a road scene; its last ~14 % is a blank dark bar (the official program prints the
 * question there), so it can be cut off. `strip`: a row of signs. `whole`: shown as it is.
 */
export type TicketPhotoShape = "road" | "strip" | "whole";

/** Photo numbers (`ticketIMG-<n>.jpg`) that are a row of signs, as [first, last]. */
const SIGN_STRIPS: readonly (readonly [number, number])[] = [
  [37, 37],
  [252, 259],
  [404, 409],
  [497, 497],
  [601, 720],
  [722, 797],
  [1139, 1153],
  [1167, 1189],
  [1193, 1241],
  [1245, 1246],
  [1325, 1325],
  [1793, 1793],
];

/**
 * Road photos with something to see inside the bar, mostly a blinking indicator (it can decide
 * the answer). Found by searching all 531 road photos for coloured light there, 2026-12-14.
 */
const NEVER_CROPPED: ReadonlySet<number> = new Set([
  6, 198, 267, 318, 511, 1157, 1583, 1584, 1794,
]);

/** Known from the file name, so the right space is there before the photo loads. */
export function ticketPhotoShape(src: string): TicketPhotoShape {
  const number = Number(/ticketIMG-(\d+)\.jpe?g$/i.exec(src)?.[1] ?? NaN);
  if (Number.isNaN(number) || NEVER_CROPPED.has(number)) return "whole";
  const isStrip = SIGN_STRIPS.some(
    ([first, last]) => number >= first && number <= last,
  );
  return isStrip ? "strip" : "road";
}
