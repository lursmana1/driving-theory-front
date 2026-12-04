import { crossroad } from "../crossroad";
import { BLUE_CAR, truck, VAN } from "../vehicles";

/**
 * Ticket 92, copied from its photo: the plate under our main-road sign shows the main road bending from us to the left.
 * So the blue car is on the main road even when it turns back; the truck and the yellow minibus are not.
 */
export default crossroad({
  lanes: [90, 76],
  scale: 0.8,
  arms: {
    n: { crosswalk: true, sign: "giveWay" },
    e: { crosswalk: true, sign: "giveWay" },
    s: { centre: "solid", stop: "line", crosswalk: true, sign: "main" },
    w: { crosswalk: true, sign: "main" },
  },
  main: ["s", "w"],
  plate: true,
  buildings: [
    [0, 0, 280, 108],
    [720, 0, 286, 108],
  ],
  trees: [
    [330, 40, 26],
    [676, 36, 24],
    [300, 440, 30],
  ],
  vehicles: [
    {
      id: "blue",
      ...BLUE_CAR,
      from: "s",
      to: "s",
      go: 0,
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ლურჯი მთავარ გზაზეა, ამიტომ მობრუნებისასაც პირველი გადის.",
        en: "The blue car is on the main road, so it goes first even when making a U-turn.",
        ru: "Синий на главной дороге, поэтому едет первым даже при развороте.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#2fa84a", bed: "#c3c9d0", inside: "#9aa3ad", box: true }),
      from: "n",
      to: "s",
      go: 3.5,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო ყვითელს მარჯვნიდან უახლოვდება, ამიტომ მასზე ადრე გადის.",
        en: "The truck comes from the yellow one's right, so it goes before it.",
        ru: "Грузовик приближается к жёлтому справа, поэтому едет раньше него.",
      },
    },
    {
      id: "yellow",
      ...VAN,
      from: "e",
      to: "s",
      go: 6,
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "ყვითელს მარჯვნივ სატვირთო ჰყავდა, ამიტომ ბოლოს გადის.",
        en: "The truck was on the yellow one's right, so the yellow one goes last.",
        ru: "Справа от жёлтого был грузовик, поэтому жёлтый едет последним.",
      },
    },
  ],
});
