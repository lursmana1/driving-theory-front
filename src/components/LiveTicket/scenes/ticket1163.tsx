import { EarthHeap, PassLeftSign, RoadWorksSign } from "../placesD";
import { roadway } from "../roadway";
import { BLUE_CAR, SIDECAR } from "../vehicles";

/** Ticket 1163, copied from its photo: a heap of earth on the line between our two lanes, and the sign says to pass it on the left. */
export default roadway({
  lane: 88,
  oncoming: 1,
  ours: 2,
  centreY: 176,
  centre: "solid",
  country: true,
  scale: 0.66,
  trees: [
    [60, 28, 34],
    [190, 20, 34],
    [320, 30, 32],
    [450, 20, 34],
    [580, 30, 32],
    [710, 20, 34],
    [840, 30, 34],
    [960, 20, 32],
    [60, 450, 34],
    [190, 480, 36],
    [320, 445, 34],
    [450, 482, 36],
    [920, 460, 36],
  ],
  objects: (
    <>
      <g transform="translate(790 264) scale(0.85)">
        <EarthHeap x={0} y={0} />
      </g>
      <PassLeftSign x={680} y={452} />
      <RoadWorksSign x={790} y={456} />
    </>
  ),
  vehicles: [
    {
      id: "blue",
      ...BLUE_CAR,
      x: 110,
      y: 300,
      speed: 170,
      shifts: [[115, 455, 204]],
      blinker: "left",
      go: 0,
      still: 2.4,
      mark: "go",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "ლურჯ ნიშანზე ისარი მარცხნივაა, ამიტომ მსუბუქი დაბრკოლებას მარცხნიდან უვლის.",
        en: "The arrow on the blue sign points to the left, and that is where the car passes.",
        ru: "Стрелка на синем знаке указывает налево, и легковой объезжает препятствие слева.",
      },
    },
    {
      id: "motorcycle",
      ...SIDECAR,
      x: 520,
      y: 300,
      stays: true,
      numberRight: true,
      forbidden: [[530, 680, 331]],
      go: 4.2,
      mark: "stop",
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მარჯვნიდან შემოვლას ნიშანი კრძალავს, ამიტომ მოტოციკლი იქით ვერ წავა.",
        en: "The sign forbids passing on the right, so the motorcycle may not go that way.",
        ru: "Объезжать справа знак запрещает, поэтому мотоциклу туда нельзя.",
      },
    },
  ],
});
