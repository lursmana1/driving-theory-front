import { Car, TrafficLight } from "../art";
import { crossroad } from "../crossroad";
import { slower, withSecondTurn } from "../signals";

/**
 * Ticket 1278, copied from its photo: green at our stop line on the main road, red at the crosswalk of the road on the right;
 * there is no stop line there.
 */
const scene = crossroad({
  lanes: [70, 80],
  scale: 0.74,
  centreY: 240,
  arms: {
    n: {},
    e: { centre: "dashed", crosswalk: true },
    s: { in: 2, dividers: "solid", crosswalk: true, stop: "line", light: "green", sign: "main", bigLight: true },
    w: {},
  },
  buildings: [[640, 0, 366, 90]],
  trees: [
    [80, 80, 30],
    [220, 70, 28],
    [340, 100, 24],
    [90, 440, 34],
    [230, 480, 26],
    [920, 470, 30],
  ],
  surface: (
    <g transform="translate(722 118) scale(1.4)">
      <TrafficLight state="red" />
    </g>
  ),
  vehicles: [
    {
      id: "car",
      art: <Car body="#5b626d" roof="#454b54" />,
      size: [124, 52],
      from: "s",
      to: "e",
      lane: 2,
      go: 1.8,
      mark: "go",
      label: { ka: "შესვლა მწვანეზე", en: "In on green", ru: "Въезд на зелёный" },
      caption: {
        ka: "გზაჯვარედინზე მწვანეზე შედიხარ: შეგიძლია მარჯვნივ მოუხვიო.",
        en: "You enter the junction on green, so you may turn right.",
        ru: "Ты въезжаешь на зелёный: можно повернуть направо.",
      },
    },
  ],
});

export default slower(
  withSecondTurn(scene, "car", {
    mark: "go",
    start: 3.5,
    still: 3.9,
    label: { ka: "გასვლა წითელზე", en: "Out on red", ru: "Выезд на красный" },
    caption: {
      ka: "გასასვლელზე „სდექ“ ხაზი არ არის: წითელთან არ ჩერდები, თუ სხვებს ხელს არ უშლი.",
      en: "There is no stop line at the exit: you don't stop for the red if you hinder nobody.",
      ru: "На выезде нет стоп-линии: на красный не останавливаешься, если никому не мешаешь.",
    },
  }),
  1.45,
);
