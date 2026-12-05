import { crossroad } from "../crossroad";
import { TROLLEYBUS } from "../placesI";
import { VAN, truck } from "../vehicles";

/**
 * Ticket 77, copied from its photo: the plate under our main-road sign shows the main road from us to the left, so the yellow van goes
 * first. The truck and the trolleybus are on the secondary road, and the truck is on the trolleybus's right.
 */
export default crossroad({
  lanes: [64, 76],
  scale: 0.7,
  arms: {
    n: { in: 2, out: 2, centre: "dashed", crosswalk: true, sign: "giveWay" },
    e: { centre: "solid", sign: "giveWay" },
    s: { in: 2, out: 2, centre: "solid", crosswalk: true, sign: "main" },
    w: { centre: "solid", crosswalk: true, sign: "main" },
  },
  main: ["s", "w"],
  plate: true,
  buildings: [[740, 0, 266, 90]],
  trees: [
    [60, 70, 32],
    [180, 60, 28],
    [300, 80, 30],
    [690, 60, 26],
    [90, 450, 34],
    [240, 480, 28],
    [910, 450, 32],
  ],
  vehicles: [
    {
      id: "yellow",
      ...VAN,
      from: "s",
      to: "w",
      go: 0,
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "მთავარი გზა მარცხნივ უხვევს და ყვითელი მასზე მიდის: პირველი გადის.",
        en: "The yellow van is on the main road, which turns left: it goes first.",
        ru: "Жёлтый на главной дороге, которая поворачивает налево: едет первым.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#2f6fc4", bed: "#2f6fc4", inside: "#2558a0", box: true }),
      from: "n",
      to: "s",
      go: 3,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთოს მარჯვნიდან არავინ უახლოვდება, ამიტომ ტროლეიბუსზე ადრე გადის.",
        en: "Nobody comes from the truck's right, so it goes before the trolleybus.",
        ru: "Справа от грузовика никого нет, поэтому он едет раньше троллейбуса.",
      },
    },
    {
      id: "trolleybus",
      ...TROLLEYBUS,
      from: "e",
      to: "w",
      go: 5.8,
      label: { ka: "ტროლეიბუსი", en: "Trolleybus", ru: "Троллейбус" },
      caption: {
        ka: "ტროლეიბუსი მეორეხარისხოვან გზაზეა და მარჯვნიდან მომავალ სატვირთოს უთმობს.",
        en: "The trolleybus is on the secondary road and gives way to the truck on its right.",
        ru: "Троллейбус на второстепенной и уступает грузовику справа.",
      },
    },
  ],
});
