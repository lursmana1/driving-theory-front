import { crossroad } from "../crossroad";
import { LorryRoutePlate, NoEntryForLorriesSign } from "../placesG";
import { GiveWaySign } from "../roadside";
import { truck, WHITE_CAR } from "../vehicles";

/**
 * Ticket 192, copied from its photo: no entry for lorries straight on, a plate that recommends them the way to the left, and green
 * with a lit arrow to the right.
 */
export default crossroad({
  lanes: [62, 56],
  scale: 0.58,
  centreY: 225,
  arms: {
    n: { in: 2, out: 2, centre: "solid", crosswalk: true, stop: "line" },
    e: { in: 2, out: 2, centre: "solid", crosswalk: true, stop: "line" },
    s: {
      in: 2,
      out: 2,
      centre: "solid",
      dividers: "solid",
      crosswalk: true,
      stop: "line",
      light: "greenRight",
      bigLight: true,
    },
    w: { in: 2, out: 2, centre: "solid" },
  },
  buildings: [
    [0, 0, 300, 76],
    [800, 0, 206, 76],
  ],
  trees: [
    [340, 50, 22],
    [90, 430, 30],
    [240, 480, 28],
  ],
  surface: (
    <>
      <g transform="translate(712 36) scale(0.88)">
        <NoEntryForLorriesSign x={0} y={0} />
      </g>
      <GiveWaySign x={890} y={404} />
      <LorryRoutePlate x={890} y={460} />
    </>
  ),
  vehicles: [
    {
      id: "car",
      ...WHITE_CAR,
      from: "s",
      to: "n",
      go: 1.8,
      mark: "go",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი პირდაპირ მიდის: „შესვლა აკრძალულია“ აქ მხოლოდ სატვირთოებს ეხება.",
        en: "The car goes straight on: here the no-entry sign is only for lorries.",
        ru: "Легковой едет прямо: запрет въезда здесь касается только грузовых.",
      },
    },
    {
      id: "lorry",
      ...truck({ cab: "#4a3f3a" }),
      from: "s",
      to: "e",
      lane: 2,
      toLane: 2,
      numberRight: true,
      go: 5.4,
      mark: "go",
      label: { ka: "სატვირთო", en: "Lorry", ru: "Грузовой" },
      caption: {
        ka: "სატვირთოს მარჯვნივ მოხვევა შეუძლია: მარცხენა ისარი მხოლოდ რეკომენდაციაა.",
        en: "The lorry may turn right: the arrow to the left is only a recommendation.",
        ru: "Грузовому можно направо: стрелка налево — только рекомендация.",
      },
    },
  ],
});
