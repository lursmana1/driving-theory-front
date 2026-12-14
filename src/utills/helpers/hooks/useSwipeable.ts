import { useRef, type PointerEvent } from "react";
import { SWIPE_EDGE_RESISTANCE } from "@/CONSTS/swipe";
import { dragAxis, swipeDirection } from "@/utills/helpers/swipe";

type UseSwipeableOptions = {
  /** Leave a side out when there is nothing to swipe to: the content then only gives a little. */
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
};

type Drag = {
  pointerId: number;
  x: number;
  y: number;
  startedAt: number;
  /** False until the finger has clearly gone sideways. */
  horizontal: boolean;
};

const isZoomedIn = () => (window.visualViewport?.scale ?? 1) > 1.01;

/**
 * Left / right swipe on an area that scrolls up and down (fingers and pens, not the mouse).
 *
 * Put `handlers` on the scrolling element together with `touch-action: pan-y pinch-zoom`: the
 * browser then keeps every vertical drag for scrolling and ends ours with `pointercancel`, so
 * a scroll can never turn into a swipe. `layerRef` goes on the content that follows the finger;
 * it is moved directly, without rendering React on every touch move.
 */
export function useSwipeable({
  onSwipeLeft,
  onSwipeRight,
}: UseSwipeableOptions) {
  const layerRef = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);

  const moveLayer = (offset: number) => {
    const layer = layerRef.current;
    if (!layer) return;
    // At rest the layer's own CSS transition brings it back.
    layer.style.transition = offset === 0 ? "" : "none";
    layer.style.transform = offset === 0 ? "" : `translateX(${offset}px)`;
  };

  const cancel = () => {
    drag.current = null;
    moveLayer(0);
  };

  const onPointerDown = (e: PointerEvent) => {
    // A second finger means a pinch; on a zoomed page the finger looks around.
    if (!e.isPrimary || isZoomedIn()) {
      cancel();
      return;
    }
    if (e.pointerType === "mouse") return;
    drag.current = {
      pointerId: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      startedAt: e.timeStamp,
      horizontal: false,
    };
  };

  const onPointerMove = (e: PointerEvent) => {
    const current = drag.current;
    if (!current || current.pointerId !== e.pointerId) return;
    const dx = e.clientX - current.x;

    if (!current.horizontal) {
      const axis = dragAxis(dx, e.clientY - current.y);
      if (axis === "vertical") drag.current = null;
      if (axis !== "horizontal") return;
      current.horizontal = true;
    }

    const canSwipe = dx < 0 ? onSwipeLeft : onSwipeRight;
    moveLayer(canSwipe ? dx : dx * SWIPE_EDGE_RESISTANCE);
  };

  const onPointerUp = (e: PointerEvent) => {
    const current = drag.current;
    if (!current || current.pointerId !== e.pointerId) return;
    cancel();
    if (!current.horizontal) return;
    const direction = swipeDirection(
      e.clientX - current.x,
      e.timeStamp - current.startedAt,
      e.currentTarget.clientWidth,
    );
    if (direction === "left") onSwipeLeft?.();
    if (direction === "right") onSwipeRight?.();
  };

  return {
    layerRef,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: cancel,
    },
  };
}
