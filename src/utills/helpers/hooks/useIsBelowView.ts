import { useEffect, useRef, useState } from "react";

/** Whether the element with `ref` still has to be scrolled to (e.g. the last answer). */
export function useIsBelowView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [isBelow, setIsBelow] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) =>
      setIsBelow(!entry.isIntersecting),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { ref, isBelow };
}
