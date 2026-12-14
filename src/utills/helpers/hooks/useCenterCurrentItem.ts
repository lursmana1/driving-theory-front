import { useEffect, useRef } from "react";

/**
 * A one-row strip that scrolls sideways (question numbers on a phone): whenever
 * `key` changes, the item marked `aria-current="step"` slides to the middle.
 * The strip must be positioned (`relative`), or the items' offsets are wrong.
 */
export function useCenterCurrentItem(key: unknown) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const strip = ref.current;
    const item = strip?.querySelector<HTMLElement>('[aria-current="step"]');
    if (!strip || !item || strip.scrollWidth <= strip.clientWidth) return;
    strip.scrollTo({
      left: item.offsetLeft - strip.clientWidth / 2 + item.offsetWidth / 2,
      behavior: "smooth",
    });
  }, [key]);

  return ref;
}
