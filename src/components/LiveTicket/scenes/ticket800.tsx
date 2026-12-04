import { ART } from "../art";
import { crossroad } from "../crossroad";
import { LaneSigns, UpArrow } from "../placesD";
import { BLACK_CAR, SIDECAR, VAN } from "../vehicles";

/**
 * Ticket 800, copied from its photo: tram tracks in the middle and two lanes beside them. The signs give the left turn to the lane of the
 * motorcycle, so nobody turns left from the tracks.
 */
export default crossroad({
  lanes: [62, 64],
  scale: 0.7,
  centreY: 230,
  arms: {
    n: { in: 3, out: 3, dividers: "none", crosswalk: true },
    e: {},
    s: { in: 3, out: 3, dividers: "none", stop: "line", light: "green" },
    w: { crosswalk: true, light: "red" },
  },
  rails: [
    { from: "s", to: "n" },
    { from: "n", to: "s" },
  ],
  trees: [
    [50, 60, 34],
    [160, 80, 34],
    [260, 50, 30],
    [740, 60, 32],
    [850, 90, 34],
    [950, 50, 32],
    [50, 440, 34],
    [160, 480, 34],
    [260, 430, 30],
    [940, 500, 30],
  ],
  surface: (
    <>
      <path d="M627 362V542M379 362V542M379 0V98M627 0V98" stroke={ART.marking} strokeWidth={5} strokeDasharray="30 22" />
      <UpArrow x={596} y={500} way="upLeft" />
      <UpArrow x={658} y={500} way="right" />
      <LaneSigns x={800} y={420} ways={["upLeft", "right"]} />
    </>
  ),
  vehicles: [
    {
      id: "motorcycle",
      ...SIDECAR,
      from: "s",
      to: "n",
      lane: 2,
      toLane: 2,
      go: 0,
      mark: "go",
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლის ზოლიდან პირდაპირაც მიდიან და მარცხნივაც უხვევენ.",
        en: "The motorcycle's lane is for going straight on and for turning left.",
        ru: "С полосы мотоцикла едут прямо и поворачивают налево.",
      },
    },
    {
      id: "van",
      ...VAN,
      from: "s",
      to: "e",
      lane: 3,
      numberRight: true,
      go: 2.4,
      mark: "go",
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "ყვითელი განაპირა ზოლიდან მარჯვნივ უხვევს, როგორც ნიშანი აჩვენებს.",
        en: "The yellow one turns right from the outer lane, as the sign shows.",
        ru: "Жёлтый поворачивает направо из крайней полосы, как показывает знак.",
      },
    },
    {
      id: "black",
      ...BLACK_CAR,
      from: "s",
      to: "w",
      stays: true,
      go: 5.6,
      mark: "stop",
      label: { ka: "შავი", en: "Black", ru: "Чёрный" },
      caption: {
        ka: "ნიშნის მიხედვით, მარცხნივ მოტოციკლის ზოლიდან უხვევენ და არა ლიანდაგიდან.",
        en: "By the sign you turn left from the motorcycle's lane, not from the tram tracks.",
        ru: "По знаку налево поворачивают с полосы мотоцикла, а не с трамвайных путей.",
      },
    },
  ],
});
