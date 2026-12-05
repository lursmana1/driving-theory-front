import { Ambulance } from "./art";
import type { LiveActor, LiveScene } from "./types";
import { truck } from "./vehicles";

/** Drawings shared by agent K's scenes (trucks and ambulances of the other-category tickets). */
export const AMBULANCE_OFF = { art: <Ambulance beacon={false} />, size: [156, 62] as const };
/** White closed lorry, as in most C photos. */
export const BOX_TRUCK = truck({ cab: "#eef0f2", bed: "#d9dde2", box: true });

/** A finished scene with one vehicle's route replaced (e.g. a wide U-turn the template can't draw); same id, same turn. */
export function withActor(scene: LiveScene, actor: LiveActor): LiveScene {
  if (!scene.actors.some((a) => a.id === actor.id)) throw new Error(`No actor ${actor.id}`);
  const actors = scene.actors.map((a) => (a.id === actor.id ? actor : a));
  return { ...scene, actors, duration: Math.max(...actors.map((a) => a.keys[a.keys.length - 1].t)) };
}
