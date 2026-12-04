import { ART } from "../art";
import { KeeperHouse, LevelCrossing, RailwaySign } from "../crossings";
import { roadway } from "../roadway";
import { CrossingLamps } from "../signals";
import { GREEN_CAR } from "../vehicles";

/**
 * Ticket 431, copied from its photo: a level crossing with two tracks, one stripe on the plates; the left lamp above the crosses
 * flashes yellow.
 */
export default roadway({
  lane: 72,
  oncoming: 1,
  ours: 1,
  centreY: 240,
  country: true,
  scale: 0.7,
  markings: (
    <>
      <path d="M0 174H1006M0 306H1006" />
      <path d="M60 240H380" strokeDasharray="30 40" />
    </>
  ),
  trees: [
    [60, 70, 34],
    [420, 70, 30],
    [510, 50, 26],
    [900, 60, 34],
    [90, 470, 28],
    [880, 480, 30],
  ],
  objects: (
    <>
      <path d="M400 240H528V306M812 174V240H900" fill="none" stroke={ART.marking} strokeWidth={6} />
      <LevelCrossing tracks={[632, 708]} top={168} bottom={312} />
      <KeeperHouse x={780} y={22} />
      <RailwaySign x={260} y={86} stripes={1} />
      <RailwaySign x={260} y={462} stripes={1} />
      <CrossingLamps x={530} y={436} tracks={2} />
    </>
  ),
  vehicles: [
    {
      id: "car",
      ...GREEN_CAR,
      x: 190,
      y: 273,
      speed: 125,
      leaving: 170,
      go: 1.8,
      mark: "go",
      label: { ka: "მოციმციმე ყვითელი", en: "Flashing yellow", ru: "Мигающий жёлтый" },
      caption: {
        ka: "მოციმციმე ყვითელი არ გაჩერებს: განაგრძე გზა განსაკუთრებული სიფრთხილით.",
        en: "Flashing yellow doesn't stop you: drive on with special care.",
        ru: "Мигающий жёлтый не останавливает: продолжай движение с особой осторожностью.",
      },
    },
  ],
});
