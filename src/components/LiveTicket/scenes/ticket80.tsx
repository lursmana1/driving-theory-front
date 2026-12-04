import { ART } from "../art";
import { crossroad } from "../crossroad";
import { MOTORCYCLE, RED_CAR, VAN } from "../vehicles";

/**
 * Ticket 80, copied from its photo: the main road runs left → right; our road is paved with concrete slabs and
 * cobbles and has no markings.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: { crosswalk: true, sign: "giveWay" },
    e: { centre: "solid", crosswalk: true, sign: "main" },
    s: { sign: "giveWay" },
    w: { crosswalk: true, sign: "main" },
  },
  main: ["w", "e"],
  surface: (
    <g fill={ART.kerb} opacity={0.6}>
      <rect x={430} y={372} width={66} height={180} rx={3} />
      <rect x={510} y={372} width={66} height={180} rx={3} />
    </g>
  ),
  buildings: [
    [0, 0, 300, 96],
    [700, 0, 306, 96],
  ],
  trees: [
    [90, 134, 24],
    [230, 134, 24],
    [800, 134, 24],
    [920, 134, 24],
  ],
  vehicles: [
    {
      id: "yellow",
      ...VAN,
      from: "w",
      to: "n",
      go: 0,
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "ყვითელი მთავარ გზაზეა, ამიტომ პირველი გადის.",
        en: "The yellow one is on the main road, so it goes first.",
        ru: "Жёлтый на главной дороге, поэтому едет первым.",
      },
    },
    {
      id: "moto",
      ...MOTORCYCLE,
      from: "s",
      to: "n",
      go: 2.6,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლი პირდაპირ მიდის, წითელი კი მარცხნივ უხვევს. ამიტომ ჯერ მოტოციკლი გადის.",
        en: "The motorcycle goes straight on and the red car turns left, so the motorcycle goes before it.",
        ru: "Мотоцикл едет прямо, а красный поворачивает налево, поэтому сначала едет мотоцикл.",
      },
    },
    {
      id: "red",
      ...RED_CAR,
      from: "n",
      to: "e",
      go: 5.2,
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "წითელი მარცხნივ უხვევს, ამიტომ შემხვედრს უთმობს და ბოლოს გადის.",
        en: "The red car turns left, so it gives way to oncoming traffic and goes last.",
        ru: "Красный поворачивает налево, поэтому уступает встречному и едет последним.",
      },
    },
  ],
});
