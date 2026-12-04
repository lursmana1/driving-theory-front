import { ART } from "../art";
import { crossroad } from "../crossroad";
import { BICYCLE, GREEN_CAR, WHITE_CAR } from "../vehicles";

/**
 * Ticket 511, copied from its photo: no signs, so the roads are equal and everyone has someone on the right. The white car starts, stops in
 * the junction for the bicycle and finishes last.
 */
export default crossroad({
  lanes: [80, 80],
  scale: 0.78,
  arms: {
    e: { centre: "solid" },
    s: { centre: "solid" },
    w: { centre: "solid" },
  },
  centreY: 230,
  surface: <rect x={426} y={330} width={154} height={222} fill={ART.pavement} opacity={0.35} />,
  grass: [[330, 0, 350, 70]],
  buildings: [[0, 0, 190, 90]],
  trees: [
    [250, 50, 28],
    [380, 34, 24],
    [500, 34, 22],
    [620, 34, 24],
    [760, 50, 30],
    [900, 60, 32],
  ],
  vehicles: [
    {
      id: "white",
      ...WHITE_CAR,
      from: "e",
      to: "s",
      ahead: -50,
      pause: {
        at: 120,
        until: 7,
        label: { ka: "თეთრი", en: "White", ru: "Белый" },
        caption: {
          ka: "გზა თავისუფალია: თეთრი მოხვევას ასრულებს და ბოლოს გადის.",
          en: "The way is clear: the white car finishes its turn and goes last.",
          ru: "Путь свободен: белый заканчивает поворот и уезжает последним.",
        },
      },
      go: 0,
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "თეთრი გაჩერდა. მწვანე ველოსიპედის მარჯვნივაა და ახლა ის გადის.",
        en: "The white car comes from the green car's right, so it is the first to start.",
        ru: "Белый остановился. Зелёный приближается к велосипеду справа, поэтому теперь едет зелёный.",
      },
    },
    {
      id: "green",
      ...GREEN_CAR,
      from: "s",
      to: "w",
      go: 2.2,
      label: { ka: "მწვანე", en: "Green", ru: "Зелёный" },
      caption: {
        ka: "თეთრი გაჩერდა. მწვანე ველოსიპედს მარჯვნიდან უახლოვდება, ამიტომ ახლა ის გადის.",
        en: "White has stopped. The green car comes from the bicycle's right, so it goes now.",
        ru: "Белый остановился. Зелёный приближается к велосипеду справа, поэтому едет он.",
      },
    },
    {
      id: "bike",
      ...BICYCLE,
      from: "w",
      to: "e",
      go: 4.6,
      label: { ka: "ველოსიპედი", en: "Bicycle", ru: "Велосипед" },
      caption: {
        ka: "თეთრი მარცხნივ უხვევს, ამიტომ პირდაპირ მიმავალ ველოსიპედს უთმობს.",
        en: "The white car turns left, so it gives way to the bicycle going straight on.",
        ru: "Белый поворачивает налево, поэтому уступает велосипеду, который едет прямо.",
      },
    },
  ],
});
