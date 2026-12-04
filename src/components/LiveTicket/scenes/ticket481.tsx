import { ART } from "../art";
import { BusLaneSign, Person, StopBox } from "../roadside";
import { roadway } from "../roadway";
import { BLACK_CAR, VAN } from "../vehicles";

/**
 * Ticket 481, copied from its photo: two lanes each way, our right one is a bus lane. The black car pulls in to the
 * yellow box ahead of the minibus, which has dropped its passengers and is about to move off.
 */
export default roadway({
  lane: 78,
  oncoming: 2,
  ours: 2,
  centreY: 226,
  centre: "dashed",
  dash: "44 30",
  scale: 0.8,
  grass: [
    [0, 0, 420, 52],
    [760, 0, 246, 52],
    [0, 418, 290, 124],
    [920, 418, 86, 60],
  ],
  trees: [
    [80, 22, 18],
    [230, 24, 18],
    [880, 22, 18],
    [60, 480, 22],
    [165, 500, 20],
    [970, 448, 16],
  ],
  objects: (
    <>
      <path d="M420 -10V36Q420 70 386 70V76H794V70Q760 70 760 36V-10Z" fill={ART.road} />
      <path d="M420 -10V36Q420 70 386 70M794 70Q760 70 760 36V-10" fill="none" stroke={ART.kerb} strokeWidth={7} />
      <text
        transform="translate(170 343) rotate(90)"
        textAnchor="middle"
        fontSize={30}
        fontWeight={700}
        fill={ART.signYellow}
      >
        BUS
      </text>
      <BusLaneSign x={258} y={452} />
      <Person x={380} y={430} shirt="#4c5662" />
      <Person x={840} y={430} shirt="#f2f4f6" />
      <Person x={866} y={432} shirt="#2b2f36" />
      <StopBox x={885} y={343} width={126} height={58} />
    </>
  ),
  vehicles: [
    {
      id: "black",
      ...BLACK_CAR,
      x: 180,
      y: 265,
      shifts: [[520, 790, 343]],
      pause: { x: 885, until: 7 },
      speed: 190,
      blinker: "right",
      go: 0,
      label: { ka: "შავი", en: "Black", ru: "Чёрный" },
      caption: {
        ka: "უპირატესობა შავს აქვს: ის უკვე მოძრაობს, ყვითელი კი ახლა იძვრის ადგილიდან.",
        en: "The black car has priority: it is already moving, the yellow one is only starting.",
        ru: "Преимущество у чёрного: он уже движется, а жёлтый только трогается с места.",
      },
    },
    {
      id: "yellow",
      ...VAN,
      x: 340,
      y: 346,
      parked: true,
      shifts: [[350, 650, 265]],
      speed: 165,
      blinker: "left",
      go: 3.6,
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "ყვითელი სვლას მხოლოდ მაშინ იწყებს, როცა საფრთხეს არავის უქმნის.",
        en: "The yellow one moves off only when it puts nobody in danger.",
        ru: "Жёлтый начинает движение, только когда никому не создаёт опасности.",
      },
    },
  ],
});
