import { OnlySign } from "../art";
import { crossroad } from "../crossroad";
import { POLICE_NO_BEACON } from "../vehicles";

/**
 * Ticket 1019, copied from its photo: the police car has its beacon off, so the signs count: green, give way and "straight on or
 * right". It stands in the left one of two lanes. The same car shows the directions.
 */
export default crossroad({
  lanes: [64, 78],
  scale: 0.72,
  centreY: 235,
  arms: {
    n: { in: 2, out: 2, centre: "solid", crosswalk: true, stop: "line" },
    e: { crosswalk: true },
    s: {
      in: 2,
      out: 2,
      centre: "double",
      dividers: "solid",
      crosswalk: true,
      stop: "line",
      light: "green",
      sign: "giveWay",
      bigLight: true,
    },
    w: { crosswalk: true },
  },
  buildings: [
    [0, 0, 300, 84],
    [706, 0, 300, 84],
  ],
  trees: [
    [340, 120, 22],
    [80, 430, 34],
    [230, 480, 26],
    [930, 440, 34],
  ],
  surface: (
    <g transform="translate(809 448) scale(1.5)">
      <OnlySign x={0} y={0} way="upRight" />
    </g>
  ),
  vehicles: [
    {
      id: "straight",
      ...POLICE_NO_BEACON,
      copyOf: "straight",
      from: "s",
      to: "n",
      go: 1.8,
      mark: "go",
      label: { ka: "პირდაპირ", en: "Straight on", ru: "Прямо" },
      caption: {
        ka: "ციმციმა გამორთულია და ნიშნებს ემორჩილები: მარცხენა ზოლიდან პირდაპირ მიდიხარ.",
        en: "The beacon is off, so you obey the signs: from the left lane you go straight on.",
        ru: "Маячок выключен, и ты подчиняешься знакам: из левой полосы едешь прямо.",
      },
    },
    {
      id: "left",
      ...POLICE_NO_BEACON,
      copyOf: "straight",
      from: "s",
      to: "w",
      numberRight: true,
      stays: true,
      go: 5.2,
      mark: "stop",
      label: { ka: "მარცხნივ, მარჯვნივ", en: "Left, right", ru: "Налево, направо" },
      caption: {
        ka: "მარცხნივ მოხვევას ნიშანი კრძალავს, მარჯვნივ კი მარჯვენა ზოლიდან უხვევენ.",
        en: "The sign forbids the left turn, and a right turn is made from the right lane.",
        ru: "Поворот налево запрещает знак, а направо поворачивают из правой полосы.",
      },
    },
    {
      id: "right",
      ...POLICE_NO_BEACON,
      copyOf: "straight",
      from: "s",
      to: "e",
      numberRight: true,
      stays: true,
      go: 5.2,
    },
  ],
});
