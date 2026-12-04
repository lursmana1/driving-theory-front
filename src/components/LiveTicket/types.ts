import type { ReactNode } from "react";
import type { MotionKey, Segment } from "./motion";

export type LiveText = Record<"ka" | "en" | "ru", string>;

export type LiveActor = {
  id: string;
  /** Drawn around (0, 0), facing right. */
  art: ReactNode;
  /** Length and width in scene px; the tests check that no two vehicles touch. */
  size: readonly [number, number];
  path: readonly Segment[];
  keys: readonly MotionKey[];
  /** The way it must not take (overtaking where that is forbidden), drawn in red; it really drives `path`. */
  forbidden?: readonly Segment[];
  /** Distance on the path where it stands before its turn (first and last picture). */
  waitsAt: number;
  blinker?: "left" | "right";
  /** Number on the right, when another vehicle drives along on the left. */
  numberRight?: boolean;
  /** The back part of the vehicle with this id (trams bend): no number or route of its own. */
  partOf?: string;
};

/** One turn, in the order of the ticket's correct answer; more than one vehicle when they go together. */
export type LiveStep = {
  actors: readonly string[];
  /** Tickets about who may go at all: ✓ instead of the number, or ✕ for those who stay where they are. */
  mark?: "go" | "stop";
  /** Second the turn starts; it lasts until the next step. */
  start: number;
  /** Second that shows the step best as a still (reduced motion). */
  still: number;
  label: LiveText;
  caption: LiveText;
};

export type LiveScene = {
  duration: number;
  steps: readonly LiveStep[];
  actors: readonly LiveActor[];
  /** Roads, buildings, signs. `step`: 0-based current step, -1 = the whole order. */
  renderWorld: (step: number) => ReactNode;
};
