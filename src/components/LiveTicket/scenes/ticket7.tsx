import { ART, Tree } from "../art";
import { Sign } from "../crossroad";
import { along, beside, chain, freeform, type Line, type Point } from "../freeform";
import { pathData } from "../motion";
import { BUS, GREY_CAR, MOTORCYCLE } from "../vehicles";

const CENTRE: Point = [503, 236];
/** Half of the road: ours, and the two that lead away to the left and to the right. */
const [OURS, SIDE] = [84, 80];

const inFrom = (heading: number, away: number, right: number): Line => ({
  at: along({ at: CENTRE, heading }, -away, right),
  heading,
});
const outTo = (heading: number, right: number): Line => beside({ at: CENTRE, heading }, right);

/** Kerbs: left of our road, the far side, right of our road. */
const KERBS = [
  chain([inFrom(-90, 330, -OURS), outTo(205, -SIDE)], [50], 600),
  chain([inFrom(25, 600, -SIDE), outTo(-25, -SIDE)], [260], 600),
  chain([inFrom(155, 600, -SIDE), outTo(90, -OURS)], [50], 330),
].map(pathData);
const MAIN = pathData(chain([inFrom(-90, 330, 0), outTo(205, 0)], [130], 600));

/**
 * Ticket 7, copied from its photo: the road forks, and the plate under our sign shows the main road going from us to the left. The car and the
 * bus are on it, the motorcycle comes from the secondary road on the right.
 */
export default freeform({
  scale: 0.72,
  renderWorld: (step) => (
    <>
      <rect width={1006} height={542} fill={ART.pavement} />
      <path d="M-10 -10H1016V20L503 130L-10 20Z" fill={ART.grass} />
      <path d={`${KERBS[0]}L-60 -10${KERBS[1].replace("M", "L")}L1066 -10${KERBS[2].replace("M", "L")}Z`} fill={ART.road} />
      <path d={KERBS.join("")} fill="none" stroke={ART.kerb} strokeWidth={7} />
      <path d={MAIN} fill="none" stroke={ART.signYellow} strokeWidth={156} opacity={step === 0 ? 0.3 : 0.1} />
      <path d="M503 372V552" stroke={ART.marking} strokeWidth={5} />
      {[
        [330, 60, 26],
        [430, 50, 30],
        [560, 46, 28],
        [680, 60, 30],
        [503, 100, 22],
        [140, 440, 30],
        [880, 440, 30],
      ].map(([x, y, r]) => (
        <Tree key={`${x} ${y}`} x={x} y={y} r={r} />
      ))}
      <Sign type="main" x={246} y={252} />
      <Sign type="giveWay" x={760} y={62} />
      <Sign type="main" x={634} y={400} />
      <g transform="translate(634 454)">
        <rect x={-23} y={-23} width={46} height={46} rx={4} fill={ART.white} stroke={ART.ink} strokeWidth={2} />
        <path d="M0 0L17 -17" stroke={ART.ink} strokeWidth={3} />
        <path d="M0 19V0L-17 -17" fill="none" stroke={ART.ink} strokeWidth={9} />
      </g>
    </>
  ),
  vehicles: [
    {
      id: "car",
      ...GREY_CAR,
      lines: [inFrom(-90, 236, OURS / 2), outTo(205, SIDE / 2)],
      radii: [130],
      blinker: "left",
      go: 0,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "ორივე მთავარ გზაზეა, მსუბუქი კი ავტობუსს მარჯვნიდან უახლოვდება და პირველი გადის.",
        en: "The car and the bus are on the main road, and the car comes from the bus's right.",
        ru: "Оба на главной дороге, но легковой приближается к автобусу справа, поэтому он первый.",
      },
    },
    {
      id: "bus",
      ...BUS,
      lines: [inFrom(25, 300, SIDE / 2), outTo(-25, SIDE / 2)],
      radii: [170],
      blinker: "left",
      go: 2.6,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსი მთავარ გზაზეა, მოტოციკლი კი — არა, ამიტომ ჯერ ავტობუსი გადის.",
        en: "The bus is on the main road and the motorcycle isn't, so the bus goes before it.",
        ru: "Автобус на главной дороге, а мотоцикл нет, поэтому сначала едет автобус.",
      },
    },
    {
      id: "moto",
      ...MOTORCYCLE,
      lines: [inFrom(155, 250, SIDE / 2), outTo(90, OURS / 2)],
      radii: [130],
      go: 5.4,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლი მეორეხარისხოვანი გზიდან გამოდის, ამიტომ ბოლოს გადის.",
        en: "The motorcycle comes from the secondary road, so it goes last.",
        ru: "Мотоцикл выезжает со второстепенной дороги, поэтому едет последним.",
      },
    },
  ],
});
