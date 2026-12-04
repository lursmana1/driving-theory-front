import { crossroad } from "../crossroad";
import { slower } from "../signals";
import { WHITE_CAR } from "../vehicles";

/**
 * Ticket 152, copied from its photo: the light changes from green to yellow when the car is already too close to the
 * stop line to brake gently.
 */
export default slower(
  crossroad({
    lanes: [84, 80],
    scale: 0.78,
    centreY: 200,
    arms: {
      n: { centre: "solid", crosswalk: true, stop: "line" },
      e: { crosswalk: true },
      s: {
        centre: "solid",
        crosswalk: true,
        stop: "line",
        light: "green",
        lightFrom: { at: 0.95, light: "yellow" },
        bigLight: true,
      },
      w: { crosswalk: true },
    },
    grass: [[590, 0, 416, 110]],
    trees: [
      [80, 70, 30],
      [210, 60, 28],
      [330, 70, 28],
      [660, 50, 26],
      [800, 60, 26],
      [90, 400, 34],
      [230, 470, 26],
      [910, 420, 34],
    ],
  vehicles: [
    {
      id: "car",
      ...WHITE_CAR,
      from: "s",
      to: "n",
      ahead: -90,
      go: 0,
      mark: "go",
      label: { ka: "ყვითელზე გავლა", en: "Through on yellow", ru: "Проезд на жёлтый" },
      caption: {
        ka: "ყვითელი აინთო, შენ კი მკვეთრი დამუხრუჭების გარეშე ვერ ჩერდები: განაგრძე გზა.",
        en: "Yellow comes on and you can't stop without braking sharply: drive on.",
        ru: "Загорелся жёлтый, а без резкого торможения не остановиться: проезжай.",
      },
    },
  ],
  }),
  1.4,
);
