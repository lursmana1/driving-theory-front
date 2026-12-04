import { crossroad } from "../crossroad";
import { Officer, OfficerCloseUp } from "../people";
import { WHITE_CAR } from "../vehicles";

/**
 * Ticket 212, copied from its photo: the officer holds one arm up, so none of the four directions is open.
 */
export default crossroad({
  lanes: [84, 78],
  scale: 0.78,
  arms: {
    n: { crosswalk: true },
    e: { crosswalk: true },
    s: { centre: "solid", crosswalk: true },
    w: { crosswalk: true },
  },
  buildings: [[740, 0, 266, 84]],
  trees: [
    [320, 50, 24],
    [690, 40, 24],
    [800, 120, 24],
    [920, 120, 24],
    [120, 440, 30],
    [880, 440, 30],
  ],
  surface: (
    <>
      <Officer x={462} y={250} facing="s" arms="up" />
      <OfficerCloseUp x={150} y={100} />
    </>
  ),
  vehicles: [
    {
      id: "straight",
      ...WHITE_CAR,
      copyOf: "straight",
      from: "s",
      to: "n",
      stays: true,
      go: 0,
      mark: "stop",
      label: { ka: "ყველა მიმართულება", en: "All directions", ru: "Все направления" },
      caption: {
        ka: "აწეული ხელი ნიშნავს „ყურადღება, სდექ“: არც ერთი მიმართულება არ არის ღია.",
        en: "An arm held up means “attention, stop”: no direction is open.",
        ru: "Поднятая рука означает «Внимание, стоп»: не открыто ни одно направление.",
      },
    },
    {
      id: "right",
      ...WHITE_CAR,
      copyOf: "straight",
      from: "s",
      to: "e",
      stays: true,
      go: 0,
    },
    {
      id: "left",
      ...WHITE_CAR,
      copyOf: "straight",
      from: "s",
      to: "w",
      stays: true,
      go: 0,
    },
    {
      id: "back",
      ...WHITE_CAR,
      copyOf: "straight",
      from: "s",
      to: "s",
      stays: true,
      go: 0,
    },
  ],
});
