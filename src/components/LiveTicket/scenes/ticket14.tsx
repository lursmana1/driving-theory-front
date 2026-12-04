import { crossroad } from "../crossroad";
import { RED_CAR, VAN } from "../vehicles";

/**
 * Ticket 14, copied from its photo: the red car came in from the right on its last yellow and is still in the junction when
 * our light turns green; the minibus lets it finish.
 */
export default crossroad({
  lanes: [84, 80],
  scale: 0.76,
  centreY: 250,
  arms: {
    n: { crosswalk: true, light: "red", lightFrom: { at: 1.5, light: "green" } },
    e: { crosswalk: true, stop: "line", light: "yellow", lightFrom: { at: 1.1, light: "red" } },
    s: {
      centre: "solid",
      crosswalk: true,
      stop: "line",
      light: "red",
      lightFrom: { at: 1.5, light: "green" },
      bigLight: true,
    },
    w: { crosswalk: true, light: "yellow", lightFrom: { at: 1.1, light: "red" } },
  },
  buildings: [
    [0, 0, 320, 72],
    [700, 0, 306, 72],
  ],
  trees: [
    [370, 40, 22],
    [120, 450, 30],
    [250, 480, 24],
    [900, 440, 34],
  ],
  vehicles: [
    {
      id: "red",
      ...RED_CAR,
      from: "e",
      to: "s",
      go: 0,
      mark: "go",
      label: { ka: "წითელი ავტომობილი", en: "Red car", ru: "Красный автомобиль" },
      caption: {
        ka: "ყვითელზე წითელი მკვეთრი დამუხრუჭების გარეშე ვერ გაჩერდებოდა: გავლა შეუძლია.",
        en: "On yellow the red car couldn't stop without braking sharply: it may go through.",
        ru: "На жёлтый красный не мог остановиться без резкого торможения: проехать можно.",
      },
    },
    {
      id: "van",
      ...VAN,
      from: "s",
      to: "n",
      numberRight: true,
      go: 5.2,
      mark: "go",
      label: { ka: "მიკროავტობუსი", en: "Minibus", ru: "Микроавтобус" },
      caption: {
        ka: "მიკროავტობუსს მწვანე უნთია, მაგრამ ჯერ წითელ ავტომობილს უთმობს გზას.",
        en: "The minibus has green, but first it gives way to the red car.",
        ru: "У микроавтобуса зелёный, но сначала он уступает красному автомобилю.",
      },
    },
  ],
});
