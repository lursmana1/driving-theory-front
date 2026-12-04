import { ART, LightHead } from "../art";
import { SideRoad } from "../crossings";
import { poseAt } from "../motion";
import { roadway, type Traffic } from "../roadway";
import type { LiveActor, LiveScene } from "../types";
import { VAN, WHITE_CAR } from "../vehicles";

/**
 * Ticket 327, copied from its photo: red light; the minibus stopped at the stop line, the white car about one car length before
 * it. The right arm has a slip lane behind an island.
 */
const STOP = 560;
/** px each car drives, its speed, and the second the white one comes. */
const DRIVE = 480;
const SPEED = 200;
const SECOND = 4.6;

const scene = roadway({
  lane: 54,
  oncoming: 2,
  ours: 4,
  centreY: 140,
  scale: 0.66,
  trees: [
    [80, 430, 34],
    [200, 480, 30],
    [330, 430, 30],
    [970, 440, 24],
  ],
  markings: (
    <>
      <path d={`M0 140H${STOP}M0 194H${STOP}M0 248H${STOP}M${STOP} 140V302`} />
      <path d={`M6 302H${STOP}M6 86H1006`} strokeDasharray="30 22" />
    </>
  ),
  surface: (
    <>
      <SideRoad x={800} edge={356} width={250} />
      <path d="M560 356Q700 362 700 552H690V356Z" fill={ART.road} />
      <path d="M572 356H670" stroke={ART.road} strokeWidth={12} />
      <path d="M925 552V390Q925 356 959 356" fill="none" stroke={ART.kerb} strokeWidth={7} />
      <path d="M560 358Q676 380 676 552" fill="none" stroke={ART.kerb} strokeWidth={7} />
      <path d="M590 306H694L736 396Q690 322 590 306Z" fill={ART.pavement} stroke={ART.kerb} strokeWidth={6} />
      <path d="M690 440H925" stroke={ART.marking} strokeWidth={34} strokeDasharray="13 12" />
    </>
  ),
  objects: (
    <g transform="translate(600 452) scale(2)">
      <LightHead red />
    </g>
  ),
  vehicles: [
    {
      id: "van",
      ...VAN,
      x: STOP - 58,
      y: 275,
      numberRight: true,
      stays: true,
      go: 0,
      mark: "go",
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "ყვითელი წესისამებრ გაჩერდა: წითელზე „სდექ“ ხაზთან.",
        en: "The yellow minibus stopped by the rules: on red, at the stop line.",
        ru: "Жёлтый остановился по правилам: на красный, у стоп-линии.",
      },
    },
    {
      id: "white",
      ...WHITE_CAR,
      x: STOP - 135,
      y: 221,
      stays: true,
      go: SECOND,
      mark: "stop",
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "თეთრი ადრე გაჩერდა: წითელზე „სდექ“ ხაზთან უნდა გაჩერებულიყო.",
        en: "The white car stopped too early: on red you stop at the stop line.",
        ru: "Белый остановился рано: на красный останавливаются у стоп-линии.",
      },
    },
  ],
});

/** Drives up from the left from second `from` on and stops at its place for good. */
function drivesUp(actor: LiveActor, from: number): Traffic {
  const { x, y } = poseAt(actor.path, actor.waitsAt);
  const start = from === 0 ? [] : [{ t: 0, d: 0, v: 0 }, { t: from, d: 0, v: 0 }];
  return {
    ...actor,
    traffic: true,
    path: [{ type: "line", from: [x - DRIVE, y], to: [x, y] }],
    keys: [
      ...start,
      { t: from + 0.01, d: 0, v: SPEED },
      { t: from + 0.91, d: 0.9 * SPEED, v: SPEED },
      { t: from + 0.91 + (2 * (DRIVE - 0.9 * SPEED)) / SPEED, d: DRIVE, v: 0 },
    ],
    waitsAt: DRIVE,
  };
}

export default {
  ...scene,
  duration: 11.5,
  actors: scene.actors.map((actor, i) => drivesUp(actor, i * SECOND)),
  steps: scene.steps.map((s, i) => ({ ...s, start: i * SECOND, still: i * SECOND + 4.2 })),
  renderWorld: (step) => (
    <>
      {scene.renderWorld(step)}
      {step !== 0 && <rect x={STOP - 90} y={199} width={84} height={44} fill={ART.signRed} opacity={0.55} />}
    </>
  ),
} satisfies LiveScene;
