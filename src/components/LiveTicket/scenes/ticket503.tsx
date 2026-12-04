import { ART } from "../art";
import { MAN_DARK, MAN_WHITE } from "../people";
import { roadway } from "../roadway";
import { BICYCLE, RED_CAR, truck } from "../vehicles";
import { Driveway } from "../yards";

const COBBLES = "#7d8590";

/**
 * Ticket 503, copied from its photo, turned like ticket 361: the truck and the cyclist come towards us there, so they go
 * to the right here. The red car leaves the cobbled yard at the bottom and turns right; two people walk across its way.
 */
export default roadway({
  lane: 124,
  oncoming: 1,
  ours: 1,
  centreY: 176,
  centre: "solid",
  scale: 0.75,
  trees: [
    [60, 336, 24],
    [160, 340, 22],
    [260, 336, 24],
    [740, 338, 22],
    [880, 336, 24],
  ],
  surface: (
    <>
      <path d="M330 388H680V552H330Z" fill={COBBLES} />
      <Driveway x={400} y={300} width={210} depth={92} fill={COBBLES} />
      <path
        d="M345 416H665M345 444H665M345 472H665M345 500H665M345 528H665"
        stroke={ART.pavement}
        strokeWidth={2}
        strokeDasharray="22 5"
      />
      <rect y={388} width={330} height={164} fill={ART.roofEdge} />
      <rect y={395} width={323} height={157} fill={ART.roof} />
      <rect x={680} y={388} width={336} height={164} fill={ART.roofEdge} />
      <rect x={687} y={395} width={329} height={157} fill={ART.roof} />
    </>
  ),
  vehicles: [
    {
      id: "man",
      ...MAN_DARK,
      onFoot: true,
      x: 385,
      y: 326,
      to: 640,
      numberRight: true,
      label: {
        ka: "ქვეითები, ველოსიპედი, სატვირთო",
        en: "Pedestrians, bicycle, truck",
        ru: "Пешеходы, велосипед, грузовик",
      },
      caption: {
        ka: "მიმდებარე ტერიტორიიდან გამომავალი გზაზე მოძრავებსაც უთმობს და ქვეითებსაც.",
        en: "A driver coming from an adjacent area gives way both to road traffic and to pedestrians.",
        ru: "Выезжая с прилегающей территории, водитель уступает и транспорту, и пешеходам.",
      },
    },
    { id: "man2", ...MAN_WHITE, onFoot: true, x: 625, y: 362, to: 370, numberRight: true },
    { id: "bike", ...BICYCLE, x: 280, y: 278, cruise: 150, speed: 155, leaving: 160, go: 0 },
    {
      id: "truck",
      ...truck({ cab: "#2f6fc4", bed: "#2f5f9f", inside: "#274a78" }),
      x: 100,
      y: 222,
      cruise: 130,
      speed: 150,
      leaving: 160,
      go: 0,
    },
    {
      id: "red",
      ...RED_CAR,
      x: 505,
      y: 442,
      heading: -90,
      moves: [130, [66, 90]],
      speed: 110,
      leaving: 150,
      blinker: "right",
      go: 4,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქმა ყველა გაატარა და მხოლოდ ახლა გადის გზაზე.",
        en: "The car let everyone pass and only now drives onto the road.",
        ru: "Легковой всех пропустил и только теперь выезжает на дорогу.",
      },
    },
  ],
});
