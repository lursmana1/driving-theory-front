import { crossroad } from "../crossroad";
import { BLUE_CAR, MOTORCYCLE, truck, WHITE_CAR } from "../vehicles";

/**
 * Ticket 365, copied from its photo: the road is too narrow for the truck to turn left from the left lane, so it turns from the right
 * edge. Then it gives way to everyone: the motorcycle going the same way, the white car coming towards it, the blue car turning right.
 */
export default crossroad({
  lanes: [56, 72],
  scale: 0.68,
  arms: {
    n: { in: 2, out: 2, centre: "solid" },
    e: { centre: "dashed", crosswalk: true },
    s: { in: 2, out: 2, centre: "solid", crosswalk: true },
  },
  buildings: [
    [0, 0, 300, 90],
    [700, 0, 306, 70],
  ],
  trees: [
    [330, 40, 24],
    [700, 110, 24],
    [860, 110, 24],
    [700, 440, 30],
    [880, 440, 28],
  ],
  vehicles: [
    {
      id: "white",
      ...WHITE_CAR,
      from: "s",
      to: "n",
      go: 0,
      label: { ka: "სამივე", en: "All three", ru: "Все трое" },
      caption: {
        ka: "სატვირთო მარჯვენა კიდიდან უხვევს, ამიტომ სამივეს უთმობს: ისინი ადრე გადიან.",
        en: "The truck turns from the right edge, so it gives way to all three: they go first.",
        ru: "Грузовик поворачивает от правого края, поэтому уступает всем троим: они едут первыми.",
      },
    },
    { id: "blue", ...BLUE_CAR, from: "s", to: "e", lane: 2, go: 0 },
    { id: "moto", ...MOTORCYCLE, from: "n", to: "s", go: 0 },
    {
      id: "truck",
      ...truck({ cab: "#d6343a" }),
      from: "n",
      to: "e",
      lane: 2,
      go: 3.6,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთოს უპირატესობა არავის მიმართ აქვს: ყველას გატარების შემდეგ უხვევს.",
        en: "The truck has priority over no one: it turns only after letting everyone pass.",
        ru: "У грузовика нет преимущества ни перед кем: он поворачивает, пропустив всех.",
      },
    },
  ],
});
