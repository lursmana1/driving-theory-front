import type { LiveScene, LiveText } from "./types";

/**
 * The same photo, asked about another vehicle (other licence categories): the scene of the ticket with this photo plays unchanged,
 * only the turn of the vehicle the question is about gets a caption that answers it.
 */
export function asked(scene: LiveScene, actor: string, caption: LiveText): LiveScene {
  if (!scene.steps.some((s) => s.actors.includes(actor))) throw new Error(`No turn of ${actor}`);
  return { ...scene, steps: scene.steps.map((s) => (s.actors.includes(actor) ? { ...s, caption } : s)) };
}
