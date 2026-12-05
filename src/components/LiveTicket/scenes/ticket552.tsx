import { ART, Tree } from "../art";
import { Sign } from "../crossroad";
import { GREEN_VAN } from "../lorries";
import { HEIGHT, WIDTH } from "../motion";
import { Letter, RecommendedSpeedSign, ways } from "../placesH";
import { truck } from "../vehicles";

const GRAVEL = "#a89c80";
const TREES = [[60, 20, 32], [190, 28, 30], [330, 16, 34], [480, 26, 30], [640, 18, 34], [800, 26, 32], [950, 18, 32], [100, 480, 34], [250, 430, 28], [350, 500, 32], [870, 430, 30], [960, 480, 36], [850, 520, 28]];

/**
 * Ticket 552, copied from its photo: a lorry tows a car along a country road with gravel beside it; a gravel road goes off to the right.
 * The only signs are the main road and a recommended speed, so it may take both ways.
 */
export default ways({
  car: truck({ cab: "#e9edf1", bed: "#17191d", inside: "#2b2f36", box: true }),
  at: [390, 224],
  scale: 0.62,
  towed: { ...GREEN_VAN, rope: 64 },
  renderWorld: () => (
    <>
      <rect width={WIDTH} height={HEIGHT} fill={ART.grass} />
      <rect y={62} width={WIDTH} height={278} fill={GRAVEL} />
      <path d="M540 330Q590 350 590 420V552H790V420Q790 350 850 330Z" fill={GRAVEL} />
      <rect y={96} width={WIDTH} height={176} fill={ART.road} />
      <g stroke={ART.marking} strokeWidth={5}>
        <path d="M0 102H1006M0 184H1006M0 266H560M820 266H1006" />
        <path d="M574 266H812" strokeDasharray="22 14" />
      </g>
      {TREES.map(([x, y, r]) => (
        <Tree key={`${x} ${y}`} x={x} y={y} r={r} />
      ))}
      <Sign type="main" x={510} y={376} />
      <RecommendedSpeedSign x={870} y={352} speed={70} />
      <Letter x={960} y={306} name="A" />
      <Letter x={760} y={480} name="B" />
    </>
  ),
  ways: [
    {
      id: "a",
      moves: [300],
      speeds: [[0, 150]],
      label: { ka: "პირდაპირ (A)", en: "Straight on (A)", ru: "Прямо (A)" },
      caption: {
        ka: "A: ნიშანი „70“ სიჩქარეს მხოლოდ გირჩევს, ბუქსირებისას მოძრაობას არ კრძალავს.",
        en: "A: the sign “70” only recommends a speed, it doesn't forbid driving while towing.",
        ru: "A: знак «70» лишь рекомендует скорость и не запрещает движение при буксировке.",
      },
    },
    {
      id: "b",
      moves: [190, [110, 90], 40],
      speeds: [[0, 110]],
      numberRight: true,
      blinker: "right",
      label: { ka: "მარჯვნივ (B)", en: "To the right (B)", ru: "Направо (B)" },
      caption: {
        ka: "B: მარჯვნივ მოხვევასაც არცერთი ნიშანი არ კრძალავს.",
        en: "B: no sign forbids turning right either.",
        ru: "B: поворот направо тоже не запрещён ни одним знаком.",
      },
    },
  ],
});
