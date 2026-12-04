import { Car, TrafficLight } from "../art";
import { crossroad } from "../crossroad";
import { slower, withSecondTurn } from "../signals";

/**
 * Ticket 1276, copied from its photo: green at our stop line, red behind the crosswalk where we leave the junction; there is no
 * stop line there.
 */
const scene = crossroad({
  lanes: [66, 84],
  scale: 0.72,
  centreY: 240,
  arms: {
    n: { crosswalk: true },
    e: {},
    s: { in: 2, out: 0, dividers: "none", crosswalk: true, stop: "line", light: "green", bigLight: true },
    w: {},
  },
  grass: [[0, 0, 400, 130]],
  trees: [
    [80, 70, 32],
    [200, 60, 28],
    [320, 70, 30],
    [720, 60, 30],
    [860, 70, 34],
    [90, 450, 30],
    [930, 440, 34],
  ],
  surface: (
    <g transform="translate(612 84) scale(1.7)">
      <TrafficLight state="red" />
    </g>
  ),
  vehicles: [
    {
      id: "car",
      art: <Car body="#ee7d23" roof="#cf6a1a" />,
      size: [124, 52],
      from: "s",
      to: "n",
      lane: 2,
      shifts: [[-125, 110, -66]],
      go: 1.8,
      mark: "go",
      label: { ka: "შესვლა მწვანეზე", en: "In on green", ru: "Въезд на зелёный" },
      caption: {
        ka: "გზაჯვარედინზე მწვანეზე შედიხარ: შეგიძლია შენი მიმართულებით იარო.",
        en: "You enter the junction on green, so you may drive where you are going.",
        ru: "Ты въезжаешь на зелёный: можно ехать в своём направлении.",
      },
    },
  ],
});

export default slower(
  withSecondTurn(scene, "car", {
    mark: "go",
    start: 3.7,
    still: 4.2,
    label: { ka: "გასვლა წითელზე", en: "Out on red", ru: "Выезд на красный" },
    caption: {
      ka: "გასასვლელზე „სდექ“ ხაზი არ არის: წითელთან არ ჩერდები, თუ სხვებს ხელს არ უშლი.",
      en: "There is no stop line at the exit: you don't stop for the red if you hinder nobody.",
      ru: "На выезде нет стоп-линии: на красный не останавливаешься, если никому не мешаешь.",
    },
  }),
  1.35,
);
