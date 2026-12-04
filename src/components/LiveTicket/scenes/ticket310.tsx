import { roadway } from "../roadway";
import { BLUE_CAR, truck } from "../vehicles";

/**
 * Ticket 310, copied from its photo: one lane each way with a solid centre line, and a bend to the right that hides
 * the road. The blue car may not go to the oncoming side to overtake.
 */
export default roadway({
  lane: 84,
  oncoming: 1,
  ours: 1,
  centreY: 190,
  centre: "solid",
  country: true,
  scale: 0.72,
  bend: { x: 600, r: 290, sweep: 50 },
  hiddenFrom: 760,
  trees: [
    [50, 55, 34],
    [165, 60, 33],
    [291, 55, 35],
    [397, 57, 35],
    [60, 463, 38],
    [181, 458, 33],
    [311, 462, 38],
    [423, 473, 38],
    [541, 492, 38],
    [120, 388, 24],
    [252, 396, 31],
    [383, 391, 30],
    [488, 384, 26],
    [900, 77, 33],
    [640, 395, 36],
    [700, 480, 40],
  ],
  vehicles: [
    {
      id: "blue",
      ...BLUE_CAR,
      x: 200,
      y: 232,
      follows: "truck",
      closing: 40,
      forbidden: [[205, 498, 148]],
      go: 0,
      still: 0.3,
      mark: "stop",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მოსახვევში ხილვადობა შეზღუდულია, საპირისპირო ზოლით გასწრება კი აკრძალულია.",
        en: "Visibility is limited on the bend, so overtaking on the oncoming side is forbidden.",
        ru: "На повороте видимость ограничена, поэтому обгон по встречной запрещён.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#2b2f36", bed: "#5a5f66", inside: "#4b5056" }),
      x: 415,
      y: 232,
      traffic: true,
      cruise: 115,
      speed: 170,
      go: 3,
    },
  ],
});
