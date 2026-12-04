import { exitLane, INNER, OUTER, ring, roundabout } from "../roundabout";
import { WHITE_CAR, YELLOW_CAR } from "../vehicles";

/**
 * Ticket 91, copied from its photo: the yellow car goes on round the ring in the outer lane, the white one leaves the ring from the inner
 * lane and crosses its path.
 */
export default roundabout({
  scale: 0.62,
  vehicles: [
    {
      id: "yellow",
      ...YELLOW_CAR,
      lines: [ring(OUTER, 148), ring(OUTER, 20), exitLane("e")],
      radii: [OUTER, 70],
      numberRight: true,
      go: 0,
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "ყვითელი თავის ზოლში რჩება, თეთრი კი ზოლს იცვლის, ამიტომ ჯერ ყვითელი გადის.",
        en: "The yellow car stays in its lane and the white one changes lanes, so yellow goes first.",
        ru: "Жёлтый остаётся в своей полосе, а белый её меняет, поэтому сначала едет жёлтый.",
      },
    },
    {
      id: "white",
      ...WHITE_CAR,
      lines: [ring(INNER, 137), ring(INNER, 108), exitLane("se")],
      radii: [INNER, 80],
      blinker: "right",
      go: 2.4,
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "თეთრმა გარე ზოლი უნდა გადაკვეთოს, ამიტომ იქ მოძრავ ყვითელს უთმობს.",
        en: "The white car has to cross the outer lane, so it gives way to the yellow one there.",
        ru: "Белому нужно пересечь внешнюю полосу, поэтому он уступает жёлтому.",
      },
    },
  ],
});
