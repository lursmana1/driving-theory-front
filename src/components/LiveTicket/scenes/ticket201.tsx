import { crossroad } from "../crossroad";
import { Officer, OfficerCloseUp } from "../people";
import { BUS, POLICE_NO_BEACON } from "../vehicles";

/**
 * Ticket 201, the junction of ticket 200: the officer holds one arm up, so everyone has to stop. The police car has no beacon or siren on.
 */
export default crossroad({
  lanes: [58, 78],
  scale: 0.7,
  arms: {
    n: { in: 2, out: 2, crosswalk: true },
    e: { crosswalk: true },
    s: { in: 3, out: 3, centre: "solid", crosswalk: true, stop: "line" },
    w: {},
  },
  buildings: [[700, 0, 306, 90]],
  trees: [
    [300, 50, 26],
    [740, 130, 20],
    [860, 130, 20],
    [780, 440, 30],
    [900, 440, 30],
  ],
  surface: (
    <>
      <Officer x={455} y={262} facing="s" arms="up" />
      <OfficerCloseUp x={150} y={100} />
    </>
  ),
  vehicles: [
    {
      id: "bus",
      ...BUS,
      from: "e",
      to: "w",
      stays: true,
      go: 0,
      mark: "stop",
      label: { ka: "ავტობუსი, პოლიცია", en: "Bus, police", ru: "Автобус, полиция" },
      caption: {
        ka: "აწეული ხელი ყველასთვის ნიშნავს „ყურადღება, სდექ“: ორივე უნდა გაჩერდეს.",
        en: "A raised arm means “attention, stop” for everyone: both must stop.",
        ru: "Поднятая рука для всех значит «внимание, стоп»: оба должны остановиться.",
      },
    },
    {
      id: "police",
      ...POLICE_NO_BEACON,
      from: "s",
      to: "n",
      lane: 2,
      toLane: 2,
      numberRight: true,
      stays: true,
      go: 0,
    },
  ],
});
