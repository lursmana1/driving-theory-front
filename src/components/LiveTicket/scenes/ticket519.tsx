import { ART } from "../art";
import { crossroad } from "../crossroad";
import { MAN_WHITE, WOMAN_DARK } from "../people";
import { BICYCLE, BLUE_CAR, MOPED } from "../vehicles";

/**
 * Ticket 519, copied from its photo: our paved road leaves a living street (the blue crossed-out sign). Two people walk across in front of
 * us, the bicycle and the moped go straight on along the other road.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: { crosswalk: true },
    e: { centre: "solid", crosswalk: true },
    s: { sign: "zoneEnd" },
    w: { centre: "solid", crosswalk: true },
  },
  centreY: 230,
  surface: (
    <g fill={ART.kerb} opacity={0.6}>
      <rect x={430} y={330} width={66} height={222} rx={3} />
      <rect x={510} y={330} width={66} height={222} rx={3} />
    </g>
  ),
  buildings: [
    [0, 0, 300, 70],
    [700, 0, 306, 70],
  ],
  trees: [
    [90, 112, 22],
    [230, 112, 22],
    [800, 112, 22],
    [920, 112, 22],
  ],
  vehicles: [
    {
      id: "man",
      ...MAN_WHITE,
      walks: "s",
      from: "w",
      shift: -20,
      go: 0,
      label: { ka: "ქვეითები", en: "Pedestrians", ru: "Пешеходы" },
      caption: {
        ka: "მსუბუქი საცხოვრებელი ზონიდან გამოდის, ამიტომ ქვეითებს უთმობს.",
        en: "The car is leaving a residential area, so it gives way to the pedestrians.",
        ru: "Легковой выезжает из жилой зоны, поэтому уступает пешеходам.",
      },
    },
    {
      id: "woman",
      ...WOMAN_DARK,
      walks: "s",
      from: "e",
      shift: 14,
      numberRight: true,
      go: 0,
    },
    {
      id: "bike",
      ...BICYCLE,
      from: "w",
      to: "e",
      go: 2,
      label: { ka: "ველოსიპედი, მოპედი", en: "Bicycle, moped", ru: "Велосипед, мопед" },
      caption: {
        ka: "ზონიდან გამოსვლისას ყველას უთმობ, ამიტომ ველოსიპედი და მოპედიც ადრე გადის.",
        en: "Leaving the zone you give way to everyone, so the bicycle and the moped also go before.",
        ru: "При выезде из зоны уступаешь всем, поэтому велосипед и мопед тоже едут раньше.",
      },
    },
    {
      id: "moped",
      ...MOPED,
      from: "e",
      to: "w",
      go: 2,
    },
    {
      id: "car",
      ...BLUE_CAR,
      from: "s",
      to: "w",
      go: 4.8,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "გზა თავისუფალია: მსუბუქი მხოლოდ ახლა უხვევს მარცხნივ.",
        en: "The way is clear: only now does the car turn left.",
        ru: "Путь свободен: только теперь легковой поворачивает налево.",
      },
    },
  ],
});
