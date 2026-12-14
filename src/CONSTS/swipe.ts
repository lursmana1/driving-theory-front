/** Finger travel (px) before a drag counts as horizontal or vertical. */
export const SWIPE_SLOP = 10;

/** A drag is horizontal only when it goes this many times further sideways than up or down. */
export const SWIPE_AXIS_RATIO = 1.5;

/** A slow drag changes the question after this share of the area's width… */
export const SWIPE_DISTANCE_SHARE = 0.25;

/** …but never needs more than this (px), so tablets don't ask for a huge drag. */
export const SWIPE_DISTANCE_MAX = 120;

/** A quick flick is enough when it is at least this long (px)… */
export const SWIPE_FLICK_DISTANCE = 40;

/** …and at least this fast (px per ms). */
export const SWIPE_FLICK_SPEED = 0.4;

/** How much the content follows the finger where there is nothing to swipe to. */
export const SWIPE_EDGE_RESISTANCE = 0.2;
