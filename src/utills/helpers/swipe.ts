import {
  SWIPE_AXIS_RATIO,
  SWIPE_DISTANCE_MAX,
  SWIPE_DISTANCE_SHARE,
  SWIPE_FLICK_DISTANCE,
  SWIPE_FLICK_SPEED,
  SWIPE_SLOP,
} from "@/CONSTS/swipe";

export type DragAxis = "horizontal" | "vertical";
export type SwipeDirection = "left" | "right";

/** Which way a drag goes; null while it is too short to tell. Diagonal drags are vertical (scrolling wins). */
export function dragAxis(dx: number, dy: number): DragAxis | null {
  const sideways = Math.abs(dx);
  const upDown = Math.abs(dy);
  if (Math.max(sideways, upDown) < SWIPE_SLOP) return null;
  return sideways > upDown * SWIPE_AXIS_RATIO ? "horizontal" : "vertical";
}

/** Whether a finished drag counts: far enough for the area's size, or short but fast. */
export function isSwipe(
  distance: number,
  durationMs: number,
  areaSize: number,
): boolean {
  const far =
    distance >= Math.min(areaSize * SWIPE_DISTANCE_SHARE, SWIPE_DISTANCE_MAX);
  const flicked =
    distance >= SWIPE_FLICK_DISTANCE &&
    distance >= durationMs * SWIPE_FLICK_SPEED;
  return far || flicked;
}

/**
 * Which way a finished horizontal drag swipes; null when it is not a swipe.
 * `dx` is where the finger was lifted, so dragging back cancels.
 */
export function swipeDirection(
  dx: number,
  durationMs: number,
  areaWidth: number,
): SwipeDirection | null {
  if (!isSwipe(Math.abs(dx), durationMs, areaWidth)) return null;
  return dx < 0 ? "left" : "right";
}
