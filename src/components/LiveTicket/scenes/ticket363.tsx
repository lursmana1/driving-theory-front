import { crossroad } from "../crossroad";
import { freeform } from "../freeform";
import { withActor } from "../placesK";
import { BLACK_CAR, TRAM, truck, WHITE_CAR } from "../vehicles";

const TRUCK = truck({ cab: "#3a3f46", bed: "#5a6068", inside: "#43484f" });
const GO = 4;

/**
 * Ticket 363, copied from its photo: the tram tracks run in the middle of a wide street. The road is too narrow for the truck to turn back
 * from the left lane, so it turns from the right edge: then it gives way to the tram and the white car going its way and to the black car
 * coming towards it.
 */
const base = crossroad({
  lanes: [58, 58],
  scale: 0.6,
  arms: {
    n: { in: 3, out: 3, dividers: "none" },
    s: { in: 3, out: 3, dividers: "none" },
  },
  rails: [{ from: "n", to: "s" }],
  trees: [
    [60, 60, 30],
    [60, 200, 30],
    [60, 340, 30],
    [60, 480, 30],
    [946, 60, 30],
    [946, 200, 30],
    [946, 340, 30],
    [946, 480, 30],
  ],
  vehicles: [
    {
      id: "tram",
      ...TRAM,
      from: "s",
      to: "n",
      go: 0,
      label: { ka: "სამივე", en: "All three", ru: "Все трое" },
      caption: {
        ka: "სატვირთო მარჯვენა კიდიდან ბრუნდება, ამიტომ სამივეს უთმობს: ისინი ადრე გადიან.",
        en: "The truck turns back from the right edge, so it gives way to all three: they go first.",
        ru: "Грузовик разворачивается от правого края, поэтому уступает всем троим: они едут первыми.",
      },
    },
    { id: "white", ...WHITE_CAR, from: "s", to: "n", lane: 2, toLane: 2, go: 0 },
    { id: "black", ...BLACK_CAR, from: "n", to: "s", lane: 2, toLane: 2, go: 0 },
    {
      id: "truck",
      ...TRUCK,
      from: "s",
      to: "s",
      lane: 1,
      go: GO,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთოს უპირატესობა არავის მიმართ აქვს: ყველას გატარების შემდეგ ბრუნდება.",
        en: "The truck has priority over no one: it turns back only after letting everyone pass.",
        ru: "У грузовика нет преимущества ни перед кем: он разворачивается, пропустив всех.",
      },
    },
  ],
});

/** From the right edge (lane 3) round to the far edge of the other side: wider than the template's U-turn. */
const [turning] = freeform({
  scale: 0.6,
  renderWorld: () => null,
  vehicles: [
    {
      id: "truck",
      ...TRUCK,
      lines: [
        { at: [648, 388], heading: -90 },
        { at: [648, 150], heading: 180 },
        { at: [358, 150], heading: 90 },
      ],
      radii: [145, 145],
      speed: 105,
      blinker: "left",
      go: GO,
      // only the route is used: label and caption come from the scene above
      label: { ka: "", en: "", ru: "" },
      caption: { ka: "", en: "", ru: "" },
    },
  ],
}).actors;

export default withActor(base, turning);
