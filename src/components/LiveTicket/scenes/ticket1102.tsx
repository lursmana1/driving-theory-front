import { WhiteTownEndSign } from "../placesD";
import { NoOvertakingSign } from "../roadside";
import { roadway } from "../roadway";
import { BLACK_CAR, RED_CAR } from "../vehicles";

/** Ticket 1102, copied from its photo: the "no overtaking" sign is behind both cars, and so is the end of the village, where the ban ends. */
export default roadway({
  lane: 70,
  oncoming: 1,
  ours: 1,
  centreY: 246,
  centre: "dashed",
  country: true,
  scale: 0.64,
  objects: (
    <>
      <NoOvertakingSign x={60} y={420} />
      <WhiteTownEndSign x={200} y={420} />
    </>
  ),
  trees: [
    [60, 70, 30],
    [210, 90, 26],
    [380, 60, 32],
    [560, 84, 26],
    [740, 62, 32],
    [920, 84, 28],
    [420, 470, 28],
    [600, 440, 24],
    [780, 480, 30],
    [940, 440, 26],
  ],
  vehicles: [
    {
      id: "black",
      ...BLACK_CAR,
      x: 250,
      y: 281,
      cruise: 85,
      speed: 240,
      shifts: [[255, 505, 211], [710, 960, 281]],
      blinker: "left",
      go: 0.2,
      mark: "go",
      label: { ka: "შავი", en: "Black", ru: "Чёрный" },
      caption: {
        ka: "გასწრების აკრძალვა დასახლების ბოლომდე მოქმედებდა, შავი კი უკვე გარეთაა.",
        en: "The ban on overtaking ended with the village, and the black car has already left it.",
        ru: "Запрет обгона действовал до конца населённого пункта, а чёрный из него уже выехал.",
      },
    },
    {
      id: "red",
      ...RED_CAR,
      x: 450,
      y: 281,
      traffic: true,
      cruise: 75,
      speed: 170,
      go: 3,
    },
  ],
});
