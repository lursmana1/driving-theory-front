import { crossroad } from "../crossroad";
import { BLUE_CAR, BUS, MOTORCYCLE, WHITE_CAR } from "../vehicles";

/**
 * Ticket 49, copied from its photo: the main road runs left → right; we have a give-way sign and turn left, so we give way to all three.
 */
export default crossroad({
  lanes: [62, 76],
  scale: 0.74,
  arms: {
    n: { in: 2, out: 2, crosswalk: true, sign: "giveWay" },
    e: { sign: "main" },
    s: { in: 2, out: 2, centre: "double", crosswalk: true, sign: "giveWay" },
    w: { sign: "main" },
  },
  main: ["w", "e"],
  buildings: [
    [0, 0, 290, 106],
  ],
  grass: [
    [700, 0, 306, 130],
  ],
  trees: [
    [330, 40, 26],
    [740, 60, 30],
    [830, 50],
    [920, 70, 32],
    [200, 450, 34],
  ],
  vehicles: [
    {
      id: "blue",
      ...BLUE_CAR,
      from: "e",
      to: "w",
      go: 0,
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ლურჯი მთავარ გზაზე პირდაპირ მიდის, ამიტომ პირველი გადის.",
        en: "The blue car goes straight on along the main road, so it goes first.",
        ru: "Синий едет прямо по главной дороге, поэтому он первый.",
      },
    },
    {
      id: "moto",
      ...MOTORCYCLE,
      from: "w",
      to: "n",
      go: 2.4,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლიც მთავარ გზაზეა, მაგრამ მარცხნივ უხვევს, ამიტომ ლურჯის შემდეგ გადის.",
        en: "The motorcycle is on the main road too, but it turns left, so it goes after the blue car.",
        ru: "Мотоцикл тоже на главной, но поворачивает налево, поэтому едет после синего.",
      },
    },
    {
      id: "bus",
      ...BUS,
      from: "n",
      to: "s",
      go: 4.8,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსი მეორეხარისხოვან გზაზე პირდაპირ მიდის, ამიტომ თეთრზე ადრე გადის.",
        en: "Both the bus and the white car are on the secondary road. The bus goes straight on, so it goes first.",
        ru: "Автобус и белый на второстепенной дороге. Автобус едет прямо, поэтому проезжает раньше белого.",
      },
    },
    {
      id: "white",
      ...WHITE_CAR,
      from: "s",
      to: "w",
      go: 7.2,
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "თეთრი მეორეხარისხოვანი გზიდან მარცხნივ უხვევს, ამიტომ ყველას უთმობს.",
        en: "The white car turns left from the secondary road, so it gives way to everyone.",
        ru: "Белый поворачивает налево со второстепенной дороги, поэтому уступает всем.",
      },
    },
  ],
});
