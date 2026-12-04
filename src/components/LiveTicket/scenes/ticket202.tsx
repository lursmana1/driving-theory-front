import { crossroad } from "../crossroad";
import { MAN_BLUE, MAN_WHITE, Officer, OfficerCloseUp, WOMAN_ORANGE } from "../people";
import { GREY_CAR, RED_CAR, WHITE_CAR } from "../vehicles";

/**
 * Ticket 202, copied from its photo: the officer holds one arm up, so everyone has to stop, the pedestrians at the crosswalks too. The cars
 * at the stop lines are only part of the picture.
 */
export default crossroad({
  lanes: [54, 78],
  scale: 0.8,
  arms: {
    n: { in: 2, out: 3, centre: "double", crosswalk: true, stop: "line" },
    e: { crosswalk: true },
    s: { in: 3, out: 3, centre: "double", dividers: "solid", stop: "line", sign: "main", light: "green" },
    w: { crosswalk: true },
  },
  buildings: [
    [0, 0, 270, 84],
    [780, 0, 226, 84],
  ],
  trees: [
    [320, 40, 24],
    [880, 440, 30],
  ],
  surface: (
    <>
      <g transform="translate(530 468) rotate(-90) scale(0.7)">{GREY_CAR.art}</g>
      <g transform="translate(638 468) rotate(-90) scale(0.7)">{WHITE_CAR.art}</g>
      <g transform="translate(476 80) rotate(90) scale(0.7)">{RED_CAR.art}</g>
      <Officer x={490} y={262} facing="s" arms="up" />
      <OfficerCloseUp x={150} y={440} />
    </>
  ),
  vehicles: [
    {
      id: "west",
      ...MAN_WHITE,
      walks: "n",
      from: "w",
      stays: true,
      go: 0,
      mark: "stop",
      label: { ka: "ქვეითები", en: "Pedestrians", ru: "Пешеходы" },
      caption: {
        ka: "აწეული ხელი ყველას აჩერებს, ქვეითებსაც: გადასვლა არ შეიძლება.",
        en: "An arm held up stops everyone, pedestrians too: nobody may cross.",
        ru: "Поднятая рука останавливает всех, и пешеходов тоже: переходить нельзя.",
      },
    },
    {
      id: "east",
      ...WOMAN_ORANGE,
      walks: "n",
      from: "e",
      shift: 18,
      numberRight: true,
      stays: true,
      go: 0,
    },
    {
      id: "north",
      ...MAN_BLUE,
      walks: "e",
      from: "n",
      shift: 18,
      stays: true,
      go: 0,
    },
  ],
});
