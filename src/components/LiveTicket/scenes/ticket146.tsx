import { ART, Car } from "../art";
import { crossroad } from "../crossroad";
import { LaneSignal } from "../signals";
import { truck } from "../vehicles";

/**
 * Ticket 146, copied from its photo: the middle lane is marked for reversible traffic on both sides and its signal is off. We
 * have green and stand in the right lane.
 */
export default crossroad({
  lanes: [74, 74],
  scale: 0.72,
  centreY: 280,
  arms: {
    n: { in: 1, out: 2, dividers: "none", crosswalk: true },
    e: { centre: "solid", crosswalk: true },
    s: { in: 2, out: 1, dividers: "none", crosswalk: true, light: "green" },
    w: { crosswalk: true },
  },
  grass: [[700, 0, 306, 110]],
  trees: [
    [80, 90, 30],
    [210, 60, 28],
    [340, 120, 24],
    [740, 130, 28],
    [90, 450, 34],
    [240, 490, 26],
  ],
  surface: (
    <>
      <path
        d="M498 -10V148M508 -10V148M572 -10V148M582 -10V148M498 412V552M508 412V552M572 412V552M582 412V552"
        stroke={ART.marking}
        strokeWidth={4}
        strokeDasharray="26 16"
      />
      <path d="M410 40H672" stroke={ART.kerb} strokeWidth={6} />
      <LaneSignal x={540} y={40} scale={0.6} />
      <path d="M850 440V545" stroke={ART.kerb} strokeWidth={9} />
      <LaneSignal x={850} y={440} scale={2.2} />
    </>
  ),
  standing: [{ art: truck({ cab: "#2f5fb8", bed: "#3b5f9c", inside: "#2f4c7d" }).art, arm: "n", at: 140 }],
  vehicles: [
    {
      id: "reversible",
      art: null,
      size: [124, 52],
      copyOf: "car",
      from: "s",
      to: "n",
      lane: 2,
      shifts: [[-135, 115, -74]],
      stays: true,
      go: 1.8,
      mark: "stop",
      label: { ka: "შუა ზოლი", en: "Middle lane", ru: "Средняя полоса" },
      caption: {
        ka: "რევერსული შუქნიშანი გამორთულია: შუა ზოლში შესვლა აკრძალულია.",
        en: "The reversible lane's signal is off: you may not enter the middle lane.",
        ru: "Реверсивный светофор выключен: на среднюю полосу въезжать нельзя.",
      },
    },
    {
      id: "car",
      art: <Car body="#5b626d" roof="#454b54" />,
      size: [124, 52],
      copyOf: "car",
      from: "s",
      to: "n",
      lane: 2,
      toLane: 2,
      numberRight: true,
      go: 5.2,
      mark: "go",
      label: { ka: "მარჯვენა ზოლი", en: "Right lane", ru: "Правая полоса" },
      caption: {
        ka: "შენ მწვანე გინთია: პირდაპირ მარჯვენა ზოლით მიდიხარ.",
        en: "You have green: you go straight on in the right lane.",
        ru: "Тебе горит зелёный: едешь прямо по правой полосе.",
      },
    },
  ],
});
