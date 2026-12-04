import { WHITE_BUS } from "../lorries";
import { roadway } from "../roadway";
import { RED_CAR, truck } from "../vehicles";

/**
 * Ticket 291, copied from its photo: the red car behind has its left indicator on and has started to overtake, so the
 * truck may not start to overtake the white bus.
 */
export default roadway({
  lane: 66,
  oncoming: 1,
  ours: 1,
  centreY: 246,
  centre: "dashed",
  country: true,
  scale: 0.62,
  trees: [
    [50, 46, 33],
    [154, 77, 37],
    [263, 82, 31],
    [390, 79, 35],
    [519, 43, 33],
    [631, 41, 35],
    [754, 49, 38],
    [879, 65, 30],
    [50, 466, 31],
    [154, 485, 34],
    [271, 472, 38],
    [386, 456, 33],
    [498, 476, 30],
    [609, 487, 37],
    [741, 449, 31],
    [847, 479, 36],
    [951, 480, 40],
  ],
  vehicles: [
    {
      id: "red",
      ...RED_CAR,
      x: 80,
      y: 279,
      cruise: 130,
      speed: 196,
      shifts: [[85, 321, 213], [725, 961, 279]],
      blinker: "left",
      go: 0,
      still: 1,
      mark: "go",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქს ჩართული აქვს მარცხნივ მოხვევის მაჩვენებელი და დაწყებული აქვს გასწრება.",
        en: "The car has its left indicator on and has already started to overtake.",
        ru: "У легкового включён левый поворотник, и он уже начал обгон.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#2f6fe0", bed: "#5a5f66", inside: "#4b5056" }),
      x: 300,
      y: 279,
      follows: "bus",
      numberRight: true,
      forbidden: [[305, 541, 213], [670, 906, 279]],
      go: 2.1,
      still: 2.3,
      mark: "stop",
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "უკან მომავალი მსუბუქი უკვე უსწრებს, ამიტომ სატვირთოს გასწრება ეკრძალება.",
        en: "The car behind is already overtaking, so the truck may not start.",
        ru: "Легковой сзади уже обгоняет, поэтому грузовику начинать обгон запрещено.",
      },
    },
    {
      id: "bus",
      ...WHITE_BUS,
      x: 510,
      y: 279,
      traffic: true,
      cruise: 42,
      speed: 190,
      go: 4,
    },
  ],
});
