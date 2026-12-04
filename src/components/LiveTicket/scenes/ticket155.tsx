import { ART } from "../art";
import { KeeperHouse, LevelCrossing } from "../crossings";
import { roadway } from "../roadway";
import { CrossingLamps } from "../signals";
import { WHITE_CAR } from "../vehicles";

/**
 * Ticket 155, copied from its photo: a level crossing with one track; the left lamp above the cross flashes yellow.
 */
export default roadway({
  lane: 72,
  oncoming: 1,
  ours: 1,
  centreY: 230,
  country: true,
  scale: 0.7,
  markings: <path d="M6 230H300M440 230H520M520 230V300M720 230H800M800 230H1010" strokeDasharray="30 22" />,
  trees: [
    [80, 70, 30],
    [240, 60, 26],
    [400, 80, 28],
    [960, 100, 34],
    [90, 450, 26],
    [900, 470, 34],
  ],
  objects: (
    <>
      <path d="M440 230H520V300M722 160V230H790" fill="none" stroke={ART.marking} strokeWidth={6} />
      <LevelCrossing tracks={[620]} top={158} bottom={302} />
      <KeeperHouse x={700} y={20} />
      <CrossingLamps x={530} y={432} />
    </>
  ),
  vehicles: [
    {
      id: "car",
      ...WHITE_CAR,
      x: 190,
      y: 266,
      speed: 125,
      leaving: 170,
      go: 1.8,
      mark: "go",
      label: { ka: "მოციმციმე ყვითელი", en: "Flashing yellow", ru: "Мигающий жёлтый" },
      caption: {
        ka: "გაჩერება საჭირო არ არის: გზა განსაკუთრებული სიფრთხილით განაგრძე.",
        en: "You don't have to stop: you may drive on, but with special care.",
        ru: "Останавливаться не нужно: можно ехать дальше, но с особой осторожностью.",
      },
    },
  ],
});
