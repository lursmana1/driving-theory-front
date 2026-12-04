import { Guardrail } from "../roadside";
import { roadway } from "../roadway";
import { GREY_CAR, truck, VAN } from "../vehicles";

/**
 * Ticket 261, copied from its photo: the yellow minibus behind has already started to overtake the grey car and the
 * truck, so the grey car may not pull out in front of it.
 */
export default roadway({
  lane: 66,
  oncoming: 1,
  ours: 1,
  centreY: 246,
  centre: "dashed",
  country: true,
  scale: 0.62,
  trees: [
    [50, 49, 31],
    [175, 66, 35],
    [286, 50, 37],
    [410, 69, 32],
    [529, 56, 37],
    [661, 54, 33],
    [773, 82, 31],
    [887, 71, 40],
    [50, 491, 30],
    [179, 481, 31],
    [299, 460, 36],
    [414, 481, 34],
    [536, 457, 39],
    [648, 454, 34],
    [765, 468, 34],
    [895, 454, 35],
  ],
  objects: (
    <>
      <Guardrail x={-10} y={140} width={1026} />
      <Guardrail x={-10} y={352} width={1026} />
    </>
  ),
  vehicles: [
    {
      id: "van",
      ...VAN,
      x: 90,
      y: 213,
      cruise: 145,
      speed: 195,
      shifts: [[690, 926, 279]],
      blinker: "left",
      go: 0,
      still: 1,
      mark: "go",
      label: { ka: "ავტობუსი", en: "Minibus", ru: "Автобус" },
      caption: {
        ka: "ყვითელ ავტობუსს გასწრება უკვე დაწყებული აქვს და მანევრს ასრულებს.",
        en: "The yellow minibus has already started to overtake and finishes the manoeuvre.",
        ru: "Жёлтый автобус уже начал обгон и завершает манёвр.",
      },
    },
    {
      id: "grey",
      ...GREY_CAR,
      x: 270,
      y: 279,
      follows: "truck",
      numberRight: true,
      forbidden: [[275, 511, 213], [600, 836, 279]],
      go: 2.1,
      still: 2.3,
      mark: "stop",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "უკან მომავალმა გასწრება უკვე დაიწყო, ამიტომ მსუბუქი თავის ზოლში რჩება.",
        en: "The one behind has already started to overtake, so the car stays in its lane.",
        ru: "Тот, кто сзади, уже начал обгон, поэтому легковой остаётся в своей полосе.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#c9ced3", bed: "#b4bcc5", inside: "#8f99a5", box: true }),
      x: 445,
      y: 279,
      traffic: true,
      cruise: 46,
      speed: 190,
      go: 3.9,
    },
  ],
});
