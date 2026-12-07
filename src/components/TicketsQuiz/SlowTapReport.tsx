"use client";

import { useEffect } from "react";
import {
  slowTapEventData,
  tapTargetLabel,
  trackSlowTap,
} from "@/utills/helpers/slowTapReport";

/** One report per document: moving between ticket pages remounts this, and a second observer would send twice. */
let isReporting = false;

/**
 * Reports the page's slowest tap to Umami when it is slow (`slow_tap`), once per page view, when the page is hidden.
 * Renders nothing; web-vitals loads after hydration so it adds no startup work (the browser buffers slow events).
 */
export function SlowTapReport() {
  useEffect(() => {
    if (isReporting) return;
    isReporting = true;
    void import("web-vitals/attribution").then(({ onINP }) =>
      onINP(
        (metric) => {
          const data = slowTapEventData(metric);
          if (data) trackSlowTap(data);
        },
        {
          generateTarget: (node) =>
            node instanceof Element ? tapTargetLabel(node) : undefined,
        },
      ),
    );
  }, []);

  return null;
}
