import { crossroad } from "../crossroad";
import { BUS, RED_CAR, truck } from "../vehicles";

/**
 * Ticket 6, copied from its photo: four lanes on our road and on the far one, the main road runs left → right.
 * The lorry turns left from the lane nearest the kerb, as in the photo. All three leave to the right.
 */
export default crossroad({
  lanes: [62, 72],
  scale: 0.72,
  arms: {
    n: { in: 2, out: 2, centre: "double", crosswalk: true, sign: "giveWay" },
    e: { crosswalk: true },
    s: { in: 2, out: 2, centre: "double", crosswalk: true, sign: "giveWay" },
    w: { sign: "main" },
  },
  main: ["w", "e"],
  buildings: [
    [0, 0, 270, 110],
    [760, 0, 246, 92],
  ],
  grass: [[690, 400, 316, 142]],
  trees: [
    [318, 40],
    [300, 150, 20],
    [682, 34, 24],
    [60, 470, 34],
    [920, 480],
  ],
  vehicles: [
    {
      id: "bus",
      ...BUS,
      from: "w",
      to: "e",
      go: 0,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსი მთავარ გზაზეა, ამიტომ პირველი გადის.",
        en: "The bus is on the main road, so it goes first.",
        ru: "Автобус на главной дороге, поэтому едет первым.",
      },
    },
    {
      id: "car",
      ...RED_CAR,
      from: "s",
      to: "e",
      lane: 2,
      go: 2.6,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი მარჯვნივ უხვევს, სატვირთო კი მარცხნივ. ამიტომ ჯერ მსუბუქი გადის.",
        en: "The car turns right and the truck turns left, so the car goes before it.",
        ru: "Легковой поворачивает направо, а грузовик налево, поэтому сначала едет легковой.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#e9edf1", bed: "#d5dbe1", inside: "#aeb7c0", box: true }),
      from: "n",
      to: "e",
      lane: 2,
      go: 5.2,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო მარცხნივ უხვევს, ამიტომ შემხვედრს უთმობს და ბოლოს გადის.",
        en: "The truck turns left, so it gives way to oncoming traffic and goes last.",
        ru: "Грузовик поворачивает налево, поэтому уступает встречному и едет последним.",
      },
    },
  ],
});
