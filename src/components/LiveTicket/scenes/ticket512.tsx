import { ART } from "../art";
import { crossroad } from "../crossroad";
import { BICYCLE, GREEN_CAR, RED_CAR } from "../vehicles";

/**
 * Ticket 512, copied from its photo: our road leaves a living street (the blue crossed-out sign), so we give way to everyone. The green car
 * turning left gives way to the bicycle. Our road is paved with slabs, without markings.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: {},
    e: { centre: "solid", crosswalk: true },
    s: { sign: "zoneEnd" },
    w: { crosswalk: true },
  },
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
      id: "bike",
      ...BICYCLE,
      from: "w",
      to: "e",
      go: 0,
      label: { ka: "ველოსიპედი", en: "Bicycle", ru: "Велосипед" },
      caption: {
        ka: "მწვანე მარცხნივ უხვევს, ამიტომ ჯერ პირდაპირ მიმავალი ველოსიპედი გადის.",
        en: "The bicycle goes straight on and the green car turns left, so the bicycle goes before it.",
        ru: "Велосипед едет прямо, а зелёный поворачивает налево, поэтому сначала едет велосипед.",
      },
    },
    {
      id: "green",
      ...GREEN_CAR,
      from: "e",
      to: "s",
      go: 2.4,
      label: { ka: "მწვანე", en: "Green", ru: "Зелёный" },
      caption: {
        ka: "მწვანემ ველოსიპედი გაატარა. ახლა გზა თავისუფალია და ისიც გადის.",
        en: "The green car only had to give way to the bicycle. Now the way is clear and it goes.",
        ru: "Зелёный должен был уступить только велосипеду. Теперь путь свободен, и он едет.",
      },
    },
    {
      id: "red",
      ...RED_CAR,
      from: "s",
      to: "w",
      go: 4.8,
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "საცხოვრებელი ზონიდან გამომავალი ყველას უთმობს, ამიტომ წითელი ბოლოს გადის.",
        en: "Leaving a residential area you give way to everyone, so the red car goes last.",
        ru: "При выезде из жилой зоны нужно уступить всем, поэтому красный едет последним.",
      },
    },
  ],
});
