import { crossroad } from "../crossroad";
import { GREEN_CAR, VAN, WHITE_CAR } from "../vehicles";

/**
 * Ticket 65, copied from its photo: no signs and no crosswalks, equal roads, so everyone gives way to the right.
 * All three leave to the left.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: { centre: "dashed" },
    e: { centre: "solid" },
    s: { centre: "solid" },
    w: { centre: "solid" },
  },
  grass: [
    [0, 0, 370, 140],
    [650, 0, 356, 140],
    [0, 410, 360, 132],
  ],
  trees: [
    [50, 60, 34],
    [150, 40],
    [240, 80],
    [330, 40, 24],
    [690, 60, 24],
    [780, 40, 32],
    [880, 70],
    [965, 40, 32],
    [300, 450, 40],
  ],
  vehicles: [
    {
      id: "yellow",
      ...VAN,
      from: "n",
      to: "w",
      go: 0,
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "ყვითელს მარჯვნიდან არავინ უახლოვდება, ამიტომ პირველი გადის.",
        en: "Nobody comes from the yellow one's right, so it goes first.",
        ru: "Справа от жёлтого никого нет, поэтому он едет первым.",
      },
    },
    {
      id: "white",
      ...WHITE_CAR,
      from: "e",
      to: "w",
      go: 2.6,
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "თეთრს მარჯვნივ ყვითელი ჰყავდა. ახლა მარჯვენა მხარე თავისუფალია და თეთრი გადის.",
        en: "The yellow one was on the white car's right. Now its right is clear and it goes.",
        ru: "Справа от белого был жёлтый. Теперь справа свободно, и белый едет.",
      },
    },
    {
      id: "green",
      ...GREEN_CAR,
      from: "s",
      to: "w",
      go: 5.2,
      label: { ka: "მწვანე", en: "Green", ru: "Зелёный" },
      caption: {
        ka: "მწვანეს მარჯვნივ თეთრი ჰყავდა, ამიტომ ბოლოს გადის.",
        en: "The white car was on the green car's right, so the green one goes last.",
        ru: "Справа от зелёного был белый, поэтому зелёный едет последним.",
      },
    },
  ],
});
