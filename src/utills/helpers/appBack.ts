/** How many steps back the nearest earlier page with this path is; null when there is none. */
export function stepsBackTo(
  paths: readonly string[],
  current: number,
  path: string,
): number | null {
  const at = paths.slice(0, current).lastIndexOf(path);
  return at < 0 ? null : current - at;
}
