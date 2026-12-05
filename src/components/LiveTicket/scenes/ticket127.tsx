import { crossroad } from "../crossroad";
import { ORANGE_CAR } from "../placesL";
import { BUS, WHITE_CAR } from "../vehicles";

/**
 * Ticket 127, copied from its photo: the plate under our main-road sign shows the main road bending from us to the right. The white car (us)
 * turns back, the bus comes on the main road from the right, the orange car drives straight on from the far, secondary road.
 */
export default crossroad({
  lanes: [84, 76],
  scale: 0.7,
  arms: {
    n: { centre: "dashed", sign: "giveWay" },
    e: { centre: "solid", crosswalk: true, sign: "main" },
    s: { centre: "solid", crosswalk: true, sign: "main" },
    w: { centre: "solid", crosswalk: true, sign: "giveWay" },
  },
  main: ["s", "e"],
  plate: true,
  buildings: [
    [0, 0, 380, 110],
    [640, 0, 366, 90],
  ],
  grass: [[780, 420, 226, 122]],
  trees: [
    [420, 40, 24],
    [600, 40, 24],
    [860, 130, 26],
  ],
  vehicles: [
    {
      id: "bus",
      ...BUS,
      from: "e",
      to: "w",
      go: 0,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსი და თეთრი მთავარ გზაზე არიან, ავტობუსი კი თეთრს მარჯვნიდან უახლოვდება.",
        en: "The bus and the white car are both on the main road, and the bus comes from the white car's right.",
        ru: "Автобус и белый оба на главной, и автобус приближается к белому справа.",
      },
    },
    {
      id: "white",
      ...WHITE_CAR,
      from: "s",
      to: "s",
      go: 3.4,
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "თეთრი მხოლოდ ავტობუსს უთმობს: ნარინჯისფერი მეორეხარისხოვან გზაზეა.",
        en: "The white car gives way only to the bus: the orange car is on the secondary road.",
        ru: "Белый уступает только автобусу: оранжевый на второстепенной дороге.",
      },
    },
    {
      id: "orange",
      ...ORANGE_CAR,
      from: "n",
      to: "s",
      go: 7.8,
      label: { ka: "ნარინჯისფერი", en: "Orange", ru: "Оранжевый" },
      caption: {
        ka: "ნარინჯისფერი მეორეხარისხოვან გზაზეა, ამიტომ ორივეს უთმობს.",
        en: "The orange car is on the secondary road, so it gives way to both.",
        ru: "Оранжевый на второстепенной дороге, поэтому уступает обоим.",
      },
    },
  ],
});
