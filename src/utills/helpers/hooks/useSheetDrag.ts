import { useRef, type PointerEvent, type RefObject } from "react";
import { SWIPE_SLOP } from "@/CONSTS/swipe";
import { isSwipe } from "@/utills/helpers/swipe";

type Drag = { y: number; startedAt: number };

/**
 * Pulling a bottom sheet down by its grab bar. The sheet follows the finger directly, without rendering React on
 * every move; let go far enough down (or with a flick) it closes, else its own CSS transition brings it back.
 */
export function useSheetDrag(
  sheetRef: RefObject<HTMLElement | null>,
  onClose: () => void,
) {
  const drag = useRef<Drag | null>(null);
  const wasDragged = useRef(false);

  const moveSheet = (offset: number) => {
    const sheet = sheetRef.current;
    if (!sheet) return;
    sheet.style.transition = offset > 0 ? "none" : "";
    sheet.style.translate = offset > 0 ? `0 ${offset}px` : "";
  };

  const pulledBy = (e: PointerEvent) =>
    drag.current ? Math.max(0, e.clientY - drag.current.y) : 0;

  const stop = () => {
    drag.current = null;
    moveSheet(0);
  };

  return {
    onPointerDown: (e: PointerEvent) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      drag.current = { y: e.clientY, startedAt: e.timeStamp };
      wasDragged.current = false;
    },
    onPointerMove: (e: PointerEvent) => {
      const offset = pulledBy(e);
      if (offset > SWIPE_SLOP) wasDragged.current = true;
      moveSheet(offset);
    },
    onPointerUp: (e: PointerEvent) => {
      if (!drag.current) return;
      const offset = pulledBy(e);
      const duration = e.timeStamp - drag.current.startedAt;
      const height = sheetRef.current?.offsetHeight ?? 0;
      stop();
      if (isSwipe(offset, duration, height)) onClose();
    },
    onPointerCancel: stop,
    // A tap on the bar closes too (and the keyboard); the click that ends a drag does not.
    onClick: () => {
      if (!wasDragged.current) onClose();
      wasDragged.current = false;
    },
  };
}
