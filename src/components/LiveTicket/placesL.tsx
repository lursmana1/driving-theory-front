import { Car } from "./art";

/** Shared parts of the "give way" and officer tickets with buses and trams (agent L). */

/** The junction of tickets 28, 124 and 474 (the photo of ticket 78): buildings, grass and trees. */
export const CYCLE_STREET = {
  lanes: [80, 76] as const,
  buildings: [
    [0, 0, 300, 108],
    [690, 0, 316, 108],
    [830, 420, 176, 122],
  ] as const,
  grass: [[300, 420, 80, 122]] as const,
  trees: [
    [346, 36, 24],
    [664, 36, 24],
    [860, 138, 24],
  ] as const,
};

/** Orange car of ticket 127. */
export const ORANGE_CAR = { art: <Car body="#f28a1d" roof="#d97712" />, size: [124, 52] } as const;
