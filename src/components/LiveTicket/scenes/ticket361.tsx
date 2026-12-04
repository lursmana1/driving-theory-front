import { ART } from "../art";
import { roadway } from "../roadway";
import { BLACK_CAR, truck } from "../vehicles";

/**
 * Ticket 361, copied from its photo: one half of a divided road, two lanes. Both vehicles drive towards us, so here the
 * photo is turned the other way: they go to the right, the wall and the other half of the road are on their left (top).
 */
export default roadway({
  lane: 90,
  oncoming: 0,
  ours: 2,
  centreY: 210,
  dash: "36 60",
  scale: 0.8,
  grass: [
    [0, 0, 1006, 20],
    [0, 440, 1006, 102],
  ],
  trees: [
    [70, 500, 26],
    [330, 506, 22],
    [640, 500, 26],
    [920, 506, 22],
  ],
  objects: (
    <>
      <rect y={20} width={1006} height={130} fill={ART.road} />
      <path d="M0 28H1006M0 142H1006M0 216H1006M0 384H1006" stroke={ART.marking} strokeWidth={4} />
      <path d="M6 85H1006" stroke={ART.marking} strokeWidth={4} strokeDasharray="36 60" />
      <rect y={150} width={1006} height={34} fill={ART.grass} />
      <rect y={184} width={1006} height={20} fill={ART.kerb} />
      <path d="M0 202H1006" stroke={ART.pavement} strokeWidth={6} />
    </>
  ),
  vehicles: [
    {
      id: "car",
      ...BLACK_CAR,
      x: 190,
      y: 345,
      cruise: 150,
      shifts: [[370, 680, 255]],
      speed: 220,
      blinker: "left",
      numberRight: true,
      go: 0,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "ზოლს ორივე ერთდროულად იცვლის. უპირატესობა მარჯვნივ მყოფს აქვს: ეს მსუბუქია.",
        en: "Both change lanes at once. The one on the right has priority: that is the car.",
        ru: "Оба перестраиваются одновременно. Преимущество у того, кто справа: у легкового.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: ART.signRed, bed: "#c9ced3", inside: "#9aa2aa", box: true }),
      x: 130,
      y: 255,
      cruise: 60,
      shifts: [[320, 720, 345]],
      speed: 170,
      blinker: "right",
      go: 2.8,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო მარცხნივაა, ამიტომ მსუბუქს ატარებს და მერე იცვლის ზოლს.",
        en: "The truck is on the left, so it lets the car pass and then changes lanes.",
        ru: "Грузовик слева, поэтому пропускает легковой и только потом перестраивается.",
      },
    },
  ],
});
