import { ART } from "../art";
import { roadway } from "../roadway";
import { LaneLights, LaneSignal } from "../signals";
import type { LiveScene } from "../types";
import { BLUE_CAR } from "../vehicles";

/**
 * Ticket 144, copied from its photo: the signal over our lane shows the yellow arrow down to the right and the green arrow, the
 * one over the lane on our left is red. The doubles without a drawing carry the ✕.
 */
const scene = roadway({
  lane: 70,
  oncoming: 2,
  ours: 2,
  centreY: 184,
  scale: 0.74,
  markings: (
    <path
      d="M6 109H1010M6 119H1010M6 179H1010M6 189H1010M6 249H1010M6 259H1010"
      strokeWidth={4}
      strokeDasharray="30 18"
    />
  ),
  trees: [
    [60, 18, 22],
    [220, 18, 22],
    [380, 18, 22],
    [700, 18, 22],
    [900, 18, 22],
    [70, 400, 30],
    [190, 470, 30],
    [940, 420, 32],
  ],
  objects: (
    <>
      <path d="M760 30V338" stroke={ART.kerb} strokeWidth={6} />
      <g transform="translate(760 149) rotate(90)">
        <LaneSignal x={0} y={0} scale={0.58} lit={["cross"]} />
      </g>
      <g transform="translate(760 219) rotate(90)">
        <LaneSignal x={0} y={0} scale={0.58} lit={["aside", "down"]} />
      </g>
      <LaneLights
        x={300}
        y={346}
        cell={134}
        lanes={[
          {},
          { light: <LaneSignal x={0} y={8} scale={0.62} lit={["cross"]} /> },
          { light: <LaneSignal x={0} y={8} scale={0.62} lit={["aside", "down"]} />, art: BLUE_CAR.art },
          {},
        ]}
      />
    </>
  ),
  vehicles: [
    {
      id: "straight",
      art: null,
      size: BLUE_CAR.size,
      x: 210,
      y: 219,
      stays: true,
      forbidden: [],
      go: 1.2,
      mark: "stop",
      label: { ka: "პირდაპირ, მარცხნივ", en: "Straight on, left", ru: "Прямо, налево" },
      caption: {
        ka: "ყვითელი ისარი გაფრთხილებს: სიგნალი შეიცვლება და ზოლი უნდა დატოვო.",
        en: "The yellow arrow warns you: the signal will change and you must leave this lane.",
        ru: "Жёлтая стрелка предупреждает: сигнал сменится, полосу нужно освободить.",
      },
    },
    {
      id: "left",
      art: null,
      size: BLUE_CAR.size,
      x: 210,
      y: 219,
      stays: true,
      forbidden: [[250, 520, 149]],
      go: 1.2,
    },
    {
      id: "car",
      ...BLUE_CAR,
      x: 210,
      y: 219,
      shifts: [[290, 560, 289]],
      blinker: "right",
      numberRight: true,
      go: 5,
      mark: "go",
      label: { ka: "მარჯვნივ", en: "To the right", ru: "Направо" },
      caption: {
        ka: "ისარი მარჯვნივ იხრება: მარჯვენა ზოლში უნდა გადახვიდე.",
        en: "The arrow points to the right: you must move into the right lane.",
        ru: "Стрелка наклонена вправо: нужно перестроиться на правую полосу.",
      },
    },
  ],
});

/** Three drawings of the same car, one per direction. */
export default { ...scene, actors: scene.actors.map((a) => ({ ...a, copyOf: "car" })) } satisfies LiveScene;
