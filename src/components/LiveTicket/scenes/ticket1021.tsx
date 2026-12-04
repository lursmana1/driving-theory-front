import { freeform, ROLL } from "../freeform";
import { MotorwayGap, OTHER, OURS } from "../motorwayGap";
import { SERVICE_TRUCK } from "../placesD";
import type { LiveScene } from "../types";

/** Ticket 1021, copied from its photo: the road-service truck with its yellow light on turns round through the gap of the motorway. */
const scene = freeform({
  scale: 0.62,
  renderWorld: () => <MotorwayGap />,
  vehicles: [
    {
      id: "truck",
      ...SERVICE_TRUCK,
      lines: [
        { at: [230 - ROLL, OURS], heading: 0 },
        { at: [650, 270], heading: -90 },
        { at: [600, OTHER], heading: 180 },
      ],
      radii: [76, 76],
      speed: 115,
      blinker: "left",
      numberRight: true,
      go: 0,
      mark: "go",
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო გზას ციმციმა სიგნალით ასუფთავებს: თუ უსაფრთხოა, მობრუნება შეუძლია.",
        en: "It cleans the road with its yellow light on, so it may turn round if that is safe.",
        ru: "Он чистит дорогу с включённым жёлтым маячком: если безопасно, развернуться можно.",
      },
    },
  ],
});

/** The still shows it in the gap. */
const shown: LiveScene = { ...scene, steps: scene.steps.map((s) => ({ ...s, still: 4 })) };

export default shown;
