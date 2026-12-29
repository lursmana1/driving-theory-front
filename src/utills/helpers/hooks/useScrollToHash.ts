"use client";

import { useEffect } from "react";

/** From here on the learner scrolls. */
const TAKES_OVER = ["pointerdown", "wheel", "keydown"] as const;

/** By then the page is loaded; a screen reader scrolls without any of the events above. */
const HOLD_MS = 4000;

/**
 * A link to a part of a page that loads piece by piece (`#id`). The browser scrolls only once; what loads above later
 * pushes the part away, and the category picker scrolls the page to itself. This keeps the part in place meanwhile.
 */
export function useScrollToHash(id: string) {
  useEffect(() => {
    if (window.location.hash !== `#${id}`) return;
    const holding = new AbortController();
    const { signal } = holding;
    const hold = () =>
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    const release = () => holding.abort();

    const observer = new ResizeObserver(hold);
    observer.observe(document.body);
    signal.addEventListener("abort", () => observer.disconnect());
    window.addEventListener("scroll", hold, { signal });
    TAKES_OVER.forEach((type) =>
      window.addEventListener(type, release, { signal }),
    );
    const timer = setTimeout(release, HOLD_MS);
    return () => {
      clearTimeout(timer);
      release();
    };
  }, [id]);
}
