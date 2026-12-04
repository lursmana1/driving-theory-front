import { freeform, ROLL } from "../freeform";
import { MotorwayGap, OTHER, OURS } from "../motorwayGap";
import { SERVICE_TRUCK } from "../placesD";
import type { LiveScene } from "../types";
import { WHITE_CAR } from "../vehicles";

/**
 * Ticket 458, copied from its photo: the road-repair truck with its yellow light on turns round through the gap of the motorway, the white
 * car drives straight on in the right lane.
 */
const scene = freeform({
  scale: 0.62,
  renderWorld: () => <MotorwayGap />,
  vehicles: [
    {
      id: "white",
      ...WHITE_CAR,
      lines: [{ at: [400 - ROLL, 415], heading: 0 }],
      radii: [],
      speed: 150,
      numberRight: true,
      go: 0,
      mark: "go",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქს ავტომაგისტრალზე პირდაპირ მოძრაობა არ ეკრძალება.",
        en: "Nothing forbids the car to drive straight on along the motorway.",
        ru: "Легковому ехать прямо по автомагистрали не запрещено.",
      },
    },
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
      go: 3,
      mark: "go",
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო გზას არემონტებს და ციმციმა უნთია: თუ უსაფრთხოა, მობრუნება შეუძლია.",
        en: "It repairs the road with its yellow light on, so it may turn round if that is safe.",
        ru: "Он ремонтирует дорогу с жёлтым маячком: если безопасно, развернуться можно.",
      },
    },
  ],
});

/** The still shows the truck in the gap. */
const shown: LiveScene = {
  ...scene,
  steps: scene.steps.map((s) => (s.actors.includes("truck") ? { ...s, still: 7.4 } : s)),
};

export default shown;
