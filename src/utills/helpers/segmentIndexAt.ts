/** Which of `count` equal segments is under `x` (px from the line's start). Past the ends = the first / last one. */
export function segmentIndexAt(
  x: number,
  lineWidth: number,
  count: number,
): number {
  const index = Math.floor((x / lineWidth) * count);
  return Math.min(count - 1, Math.max(0, index));
}
