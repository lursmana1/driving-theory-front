import "./planAnalytics"; // declares `window.umami`

/**
 * Anonymous Umami event `slow_tap`: real phones' slow taps on /tickets, with where the time went, so we know whether
 * taps during page load or taps on a loaded page make the field INP (`plans/tickets-inp-plan.md`). No user id.
 */

/** Google's "good" INP limit. Faster taps send nothing, which keeps the event count small. */
export const SLOW_TAP_MS = 200;

/** The parts of web-vitals' INP attribution this report uses (kept narrow so the helper is testable without it). */
export type SlowTapInput = {
  value: number;
  attribution: {
    interactionTarget?: string;
    inputDelay: number;
    processingDuration: number;
    presentationDelay: number;
    loadState: string;
  };
};

export type SlowTapData = {
  ms: number;
  /** Waiting for the busy main thread before the tap's code could run. */
  wait: number;
  /** Our event handlers (React render included). */
  handler: number;
  /** From the handlers to the next frame on screen (style, layout, paint). */
  paint: number;
  /** Page state at the tap: `loading` … `complete`. */
  load: string;
  target: string;
};

/** Umami data for a slow tap, or null when the tap was fast enough. */
export function slowTapEventData({
  value,
  attribution,
}: SlowTapInput): SlowTapData | null {
  if (value <= SLOW_TAP_MS) return null;
  return {
    ms: Math.round(value),
    wait: Math.round(attribution.inputDelay),
    handler: Math.round(attribution.processingDuration),
    paint: Math.round(attribution.presentationDelay),
    load: attribution.loadState,
    target: attribution.interactionTarget || "unknown",
  };
}

/** The minimum of the DOM `Element` that `tapTargetLabel` reads. */
type TargetElement = {
  tagName: string;
  getAttribute: (name: string) => string | null;
  closest: (selector: string) => TargetElement | null;
};

/**
 * A short, stable name for the tapped control, so events group well in Umami: the page area plus the control's tag
 * and its screen-reader label (`ticket button`, `header a: menu`). Tailwind class lists and answer texts would make
 * every tap unique.
 */
export function tapTargetLabel(element: TargetElement): string {
  const control =
    element.closest("button, a, input, select, summary") ?? element;
  const area =
    (control.closest('[id^="ticket-"]') && "ticket") ||
    (control.closest("header") && "header") ||
    (control.closest("nav") && "nav") ||
    (control.closest("aside") && "aside") ||
    "page";
  const label = control.getAttribute("aria-label");
  const name = `${area} ${control.tagName.toLowerCase()}`;
  return label ? `${name}: ${label.slice(0, 40)}` : name;
}

/** Sends a slow tap to Umami. Never throws. */
export function trackSlowTap(data: SlowTapData) {
  try {
    window.umami?.track("slow_tap", data);
  } catch {
    // Analytics must never break the page.
  }
}
