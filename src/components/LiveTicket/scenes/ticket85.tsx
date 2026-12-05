import { entryLane, exitLane, OUTER, ring, roundabout } from "../roundabout";
import { truck, VAN } from "../vehicles";

/**
 * Ticket 85, the roundabout of ticket 13 seen from its west side: no give-way sign at the entry, only sign 4.3. The small truck goes round
 * the ring, the yellow van comes in from its right; nothing sets the order, so the one on the right goes first.
 */
export default roundabout({
  scale: 0.62,
  vehicles: [
    {
      id: "van",
      ...VAN,
      lines: [entryLane("se", 284), ring(OUTER, 30), exitLane("e")],
      radii: [90, 70],
      go: 0,
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "ყვითელი სატვირთოს მარჯვნიდან უახლოვდება, ამიტომ პირველი გადის.",
        en: "The yellow van comes from the truck's right, so it goes first.",
        ru: "Жёлтый подъезжает к грузовику справа, поэтому едет первым.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#f2f4f6", bed: "#d9dde2", inside: "#b9bfc6" }),
      lines: [ring(OUTER, 150), ring(OUTER, 20), exitLane("e")],
      radii: [OUTER, 70],
      go: 3,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "გავლის რიგს ნიშანი არ ადგენს: სატვირთო მარჯვნიდან მომავალ ყვითელს უთმობს.",
        en: "No sign sets the order: the truck gives way to the yellow van on its right.",
        ru: "Очерёдность знаком не задана: грузовик уступает жёлтому справа.",
      },
    },
  ],
});
