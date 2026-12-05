import { ART } from "../art";
import { crossroad } from "../crossroad";
import { DoubleDashes, ReversibleRoadSign } from "../placesG";
import { LaneSignal } from "../signals";
import { WHITE_CAR } from "../vehicles";

/**
 * Ticket 389, copied from its photo: the road we turn into has five lanes, the middle one (C) is reversible and its signals are
 * off. The same car shows the three ways.
 */
export default crossroad({
  lanes: [60, 46],
  scale: 0.58,
  centreY: 246,
  arms: {
    n: { in: 2, out: 2, centre: "solid", crosswalk: true },
    e: { in: 3, out: 2, dividers: "none", crosswalk: true },
    s: { in: 2, out: 2, centre: "solid", crosswalk: true, stop: "teeth", sign: "giveWay" },
    w: { in: 2, out: 3, dividers: "none" },
  },
  buildings: [
    [0, 0, 320, 50],
    [780, 0, 226, 60],
  ],
  trees: [
    [350, 78, 20],
    [660, 40, 20],
    [720, 72, 20],
    [60, 400, 26],
    [940, 400, 30],
    [840, 480, 30],
  ],
  surface: (
    <>
      <DoubleDashes d="M0 246H352M0 200H352M694 246H1006M694 200H1006" />
      <path
        d="M0 154H352M0 292H352M694 154H1006M694 292H1006"
        stroke={ART.marking}
        strokeWidth={5}
        strokeDasharray="30 22"
      />
      <path d="M230 94V352M850 94V352" stroke={ART.kerb} strokeWidth={6} />
      <path d="M230 246V404" stroke={ART.signYellow} strokeWidth={4} />
      <g transform="translate(230 223) rotate(-90)">
        <LaneSignal x={0} y={0} scale={0.56} plain />
      </g>
      <g transform="translate(850 223) rotate(90)">
        <LaneSignal x={0} y={0} scale={0.56} plain />
      </g>
      <LaneSignal x={230} y={444} scale={2} plain />
      <ReversibleRoadSign x={657} y={474} />
    </>
  ),
  vehicles: [
    {
      id: "a",
      ...WHITE_CAR,
      copyOf: "a",
      from: "s",
      to: "w",
      toLane: 3,
      go: 1.8,
      mark: "go",
      label: { ka: "განაპირა მარჯვენა (A)", en: "Far right lane (A)", ru: "Крайняя правая (A)" },
      caption: {
        ka: "A: რევერსულ გზაზე მოხვევისას განაპირა მარჯვენა ზოლი უნდა დაიკავო.",
        en: "A: when you turn into a reversible road, you must take the far right lane.",
        ru: "A: при повороте на реверсивную дорогу нужно занять крайнюю правую полосу.",
      },
    },
    {
      id: "b",
      ...WHITE_CAR,
      copyOf: "a",
      from: "s",
      to: "w",
      toLane: 2,
      stays: true,
      go: 6,
      mark: "stop",
      label: { ka: "მეორე ზოლი (B)", en: "Second lane (B)", ru: "Вторая полоса (B)" },
      caption: {
        ka: "B: სხვა ზოლში მხოლოდ მოხვევის შემდეგ გადახვალ, თუ ის შენი მიმართულებისაა.",
        en: "B: you may change to another lane only after the turn, if it goes your way.",
        ru: "B: на другую полосу можно перейти только после поворота, если она попутная.",
      },
    },
    {
      id: "c",
      ...WHITE_CAR,
      copyOf: "a",
      from: "s",
      to: "w",
      stays: true,
      go: 9.6,
      mark: "stop",
      label: { ka: "რევერსული ზოლი (C)", en: "Reversible lane (C)", ru: "Реверсивная (C)" },
      caption: {
        ka: "C: რევერსული ზოლის შუქნიშანი გამორთულია, ამიტომ იქ გასვლა აკრძალულია.",
        en: "C: the signal above the reversible lane is off, so you must not enter it.",
        ru: "C: светофор над реверсивной полосой выключен, выезжать на неё нельзя.",
      },
    },
  ],
});
