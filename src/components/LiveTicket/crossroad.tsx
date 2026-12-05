import type { ReactNode } from "react";
import { ART, Tree, TrafficLight, type TrafficLightState } from "./art";
import {
  HEIGHT,
  pathData,
  RAD,
  segmentLength,
  WIDTH,
  type MotionKey,
  type Point,
  type Segment,
} from "./motion";
import type { Walker } from "./people";
import type { LiveActor, LiveScene, LiveStep, LiveText } from "./types";

/**
 * Builds a live ticket on a crossroad (or T-junction) of two straight roads: the scene file only says what its photo shows.
 * Arms are named as on a map, `s` = our side of the photo (the bottom), `n` = the far side.
 */
type Arm = "n" | "e" | "s" | "w";

type ArmConfig = {
  /** Lanes towards and away from the junction; one each by default. */
  in?: number;
  out?: number;
  centre?: "solid" | "dashed" | "double";
  /** Lines between lanes of the same direction; dashed by default. `solidIn`: solid only between the lanes driving in. */
  dividers?: "solid" | "solidIn" | "none";
  crosswalk?: boolean;
  /** Line where this arm stops: solid, or give-way triangles. */
  stop?: "line" | "teeth";
  /** `zoneEnd`: end of a living street, whoever leaves it gives way to everyone. */
  sign?: "main" | "giveWay" | "zoneEnd";
  light?: TrafficLightState;
  /** The light changes when this step (0-based) starts, or at this second. */
  lightFrom?: { light: TrafficLightState } & ({ step: number } | { at: number });
  /** Our own light, drawn large, when the ticket is about its lamps; a sign stands right of it. */
  bigLight?: boolean;
};

/** Stands there the whole time and has no turn (queue, traffic jam). */
type Standing = {
  art: ReactNode;
  arm: Arm;
  /** Drives away from the junction, not towards it. */
  away?: boolean;
  lane?: number;
  /** From the junction's edge to its middle, px. */
  at: number;
};

type Rails = {
  from: Arm;
  to: Arm;
  lane?: number;
  toLane?: number;
  /** Straight on only: moves to `offset` px right of its lane between two places, in px past the junction's centre. */
  shifts?: readonly (readonly [start: number, end: number, offset: number])[];
};

type Vehicle = {
  id: string;
  art: ReactNode;
  /** Unscaled length and width of the drawing. */
  size: Point;
  /** Second half of a vehicle that bends; same size. */
  back?: ReactNode;
  from: Arm;
  /** Same arm = U-turn. */
  to: Arm;
  /** Lanes are counted from the centre line. */
  lane?: number;
  toLane?: number;
  shifts?: Rails["shifts"];
  /** Stops again `at` px before the junction's centre; going on from there is a turn of its own, the last one. */
  pause?: { at: number; until: number; label: LiveText; caption: LiveText };
  numberRight?: boolean;
  /** Stands this much further along its route (already in the junction); < 0 = behind another vehicle in the lane. */
  ahead?: number;
  /** Never drives; `go` is then the second its turn starts. */
  stays?: boolean;
  /** One of several drawings of the same car, one per direction; they stand exactly on top of each other. */
  copyOf?: string;
  /** Second it starts; the first one drives in without stopping. */
  go: number;
  /** ✓ or ✕ instead of the number, on the vehicle that starts the turn. */
  mark?: LiveStep["mark"];
  /** Left out when it goes together with the vehicle before it. */
  label?: LiveText;
  caption?: LiveText;
};

/** Walks straight over one arm, where its crosswalk is (or would be). */
type Pedestrian = {
  id: string;
  art: ReactNode;
  size: Point;
  /** The arm that is crossed, and the side the pedestrian comes from. */
  walks: Arm;
  from: Arm;
  /** Distance from the middle of the crosswalk, away from the junction. */
  shift?: number;
  /** Already this far on the way from the pavement. */
  ahead?: number;
  stays?: boolean;
  mark?: LiveStep["mark"];
  /** Walks this far onto the other pavement. */
  beyond?: number;
  numberRight?: boolean;
  go: number;
  label?: LiveText;
  caption?: LiveText;
};

type CrossroadConfig = {
  /** Lane width of the vertical and the horizontal road, scene px. */
  lanes: Point;
  /** Size of the vehicle drawings. */
  scale: number;
  /** Without `n`, `e` or `w` the junction is a T. */
  arms: Partial<Record<Arm, ArmConfig>>;
  /** Moves the junction, for one-way roads that lie on one side of their centre line. */
  centreY?: number;
  /** Tracks without a tram in this ticket; a tram's own track is drawn anyway. */
  rails?: readonly Rails[];
  /** One-way plate (to the right) under our sign. */
  oneWay?: boolean;
  /** The two arms of the main road; its band is brighter while `mainStep` plays. */
  main?: readonly [Arm, Arm];
  mainStep?: number;
  /** The plate under our sign that shows how the main road turns. */
  plate?: boolean;
  buildings?: readonly (readonly [x: number, y: number, w: number, h: number])[];
  grass?: readonly (readonly [x: number, y: number, w: number, h: number])[];
  trees?: readonly (readonly [x: number, y: number, r?: number])[];
  /** Drawn on the asphalt, under the markings. */
  surface?: ReactNode;
  /** Drawn over the markings, under the vehicles. */
  objects?: ReactNode;
  standing?: readonly Standing[];
  /** In the order of the correct answer. */
  vehicles: readonly (Vehicle | Pedestrian)[];
};

const CX = WIDTH / 2;
const KERB_R = 34;
/** From the junction's edge: crosswalk, stop line, and where vehicles stand. */
const WALK = [20, 50] as const;
const STOP_LINE = 60;
/** A waiting vehicle rolls this far before it stops. */
const ROLL = 38;
const U_TURN_R = 62;
const BIG_LIGHT = 2.4;
/** From the kerb to the middle of the large light; further away when its extra section is on the left, next to the marks. */
const bigLightAt = (state?: TrafficLightState) => (state === "greenLeft" || state === "redLeft" || state === "arrowsUpRight" ? 154 : 96);
/** px/s, and how far from the kerb a pedestrian stands. */
const WALK_SPEED = 48;
const ON_PAVEMENT = 22;

/** Direction away from the junction. */
const OUT: Record<Arm, Point> = { n: [0, -1], e: [1, 0], s: [0, 1], w: [-1, 0] };
const onFoot = (v: Vehicle | Pedestrian): v is Pedestrian => "walks" in v;
const isVertical = (arm: Arm) => arm === "n" || arm === "s";

function layout({ lanes, arms, centreY: CY = HEIGHT / 2 }: CrossroadConfig) {
  const count = (arm: Arm) =>
    arms[arm] ? { in: arms[arm].in ?? 1, out: arms[arm].out ?? 1 } : { in: 0, out: 0 };
  const [n, e, s, w] = [count("n"), count("e"), count("s"), count("w")];
  const [v, h] = lanes;
  const x = { nl: CX - n.in * v, nr: CX + n.out * v, sl: CX - s.out * v, sr: CX + s.in * v };
  const y = { wt: CY - w.out * h, wb: CY + w.in * h, et: CY - e.in * h, eb: CY + e.out * h };
  return {
    CY,
    count,
    x,
    y,
    laneOf: (arm: Arm) => (isVertical(arm) ? v : h),
    /** Distance from the centre to the junction's edge. */
    edge: {
      n: CY - Math.min(y.wt, y.et),
      s: Math.max(y.wb, y.eb) - CY,
      w: CX - Math.min(x.nl, x.sl),
      e: Math.max(x.nr, x.sr) - CX,
    } satisfies Record<Arm, number>,
  };
}

type Layout = ReturnType<typeof layout>;

const stopGap = (arm: ArmConfig = {}) => (arm.crosswalk || arm.stop ? STOP_LINE + 8 : 14);

/** Markings of one arm, drawn along +x (away from the junction); +y is the side driving in. */
function ArmMarkings({ arm, config, at }: { arm: Arm; config: ArmConfig; at: Layout }) {
  const [ox, oy] = OUT[arm];
  const lane = at.laneOf(arm);
  const { in: lanesIn, out: lanesOut } = at.count(arm);
  const edge = at.edge[arm];
  const lineStart = edge + stopGap(config) - 8;
  const top = -lanesOut * lane;
  const total = (lanesIn + lanesOut) * lane;
  const stripes = Math.floor((total - 10) / 24);
  const stripeStart = top + (total - stripes * 24 + 11) / 2;
  const teeth = Math.floor((lanesIn * lane - 8) / 22);
  const dividers = [
    ...Array.from({ length: lanesIn - 1 }, (_, i) => (i + 1) * lane),
    ...Array.from({ length: lanesOut - 1 }, (_, i) => -(i + 1) * lane),
  ];
  return (
    <g transform={`matrix(${ox} ${oy} ${oy} ${-ox} ${CX} ${at.CY})`} stroke={ART.marking} strokeWidth={5}>
      {config.centre === "double" ? (
        <path d={`M${lineStart} -5H520M${lineStart} 5H520`} strokeWidth={4} />
      ) : (
        config.centre && (
          <path d={`M${lineStart} 0H520`} strokeDasharray={config.centre === "dashed" ? "30 22" : undefined} />
        )
      )}
      {config.dividers !== "none" && dividers.map((y) => (
        <path key={y} d={`M${lineStart} ${y}H520`} strokeDasharray={config.dividers === "solid" || (config.dividers && y > 0) ? undefined : "30 22"} />
      ))}
      {config.stop === "line" && <path d={`M${edge + STOP_LINE} 0V${lanesIn * lane - 4}`} strokeWidth={7} />}
      <g fill={ART.marking} stroke="none">
        {config.stop === "teeth" &&
          Array.from({ length: teeth }, (_, i) => (
            <path key={i} d={`M${edge + STOP_LINE - 4} ${8 + i * 22}v16l12 -8z`} />
          ))}
        {config.crosswalk &&
          Array.from({ length: stripes }, (_, i) => (
            <rect key={i} x={edge + WALK[0]} y={stripeStart + i * 24} width={WALK[1] - WALK[0]} height={13} />
          ))}
      </g>
    </g>
  );
}

export function Sign({ type, x, y }: { type: NonNullable<ArmConfig["sign"]>; x: number; y: number }) {
  if (type === "zoneEnd") {
    return (
      <g transform={`translate(${x} ${y})`}>
        <rect x={-20} y={-27} width={40} height={54} rx={4} fill="#1f5fc0" stroke={ART.white} strokeWidth={3} />
        <path d="M-9 -8V-13Q-9 -17 -5 -17H6Q10 -17 10 -13V-8ZM-6 17V3M8 17V7" fill="none" stroke={ART.white} strokeWidth={4} />
        <circle cx={-6} cy={-1} r={3.5} fill={ART.white} />
        <circle cx={8} cy={3} r={3} fill={ART.white} />
        <path d="M-17 23L17 -23" stroke={ART.signRed} strokeWidth={6} />
      </g>
    );
  }
  return type === "main" ? (
    <g transform={`translate(${x} ${y}) rotate(45)`}>
      <rect x={-17} y={-17} width={34} height={34} rx={4} fill={ART.white} stroke={ART.ink} strokeWidth={1.5} />
      <rect x={-10} y={-10} width={20} height={20} rx={2} fill={ART.signYellow} />
    </g>
  ) : (
    <path
      transform={`translate(${x} ${y})`}
      d="M-22 -18H22L0 20Z"
      fill={ART.white}
      stroke={ART.signRed}
      strokeWidth={8}
      strokeLinejoin="round"
    />
  );
}

function World({ config, at, step }: { config: CrossroadConfig; at: Layout; step: number }) {
  const { arms, main } = config;
  const { x, y, edge, CY } = at;
  const R = KERB_R;
  const big = arms.s?.bigLight;
  const lights: Record<Arm, Point> = {
    n: [x.nl - 32, CY - edge.n - 42],
    e: [CX + edge.e + 42, y.et - 42],
    s: big ? [x.sr + bigLightAt(arms.s?.light), CY + edge.s + 88] : [x.sr + 32, CY + edge.s + 40],
    w: [CX - edge.w - 42, y.wb + 42],
  };
  const corner = (cx: number, cy: number) => `A${R} ${R} 0 0 0 ${cx} ${cy}`;
  const kerbs =
    (arms.w ? `M-10 ${y.wt}` : `M${x.nl} ${CY}`) +
    (arms.n ? `${arms.w ? `H${x.nl - R}${corner(x.nl, y.wt - R)}` : ""}V-10H${x.nr}` : "") +
    (arms.n && arms.e ? `V${y.et - R}${corner(x.nr + R, y.et)}` : "") +
    (arms.e ? `H1016V${y.eb}` : `V${CY}H${x.sr}`) +
    (arms.s ? `${arms.e ? `H${x.sr + R}${corner(x.sr, y.eb + R)}` : ""}V552H${x.sl}` : "") +
    (arms.s && arms.w ? `V${y.wb + R}${corner(x.sl - R, y.wb)}` : "") +
    (arms.w ? "H-10Z" : `V${CY}Z`);
  const tracks = [...(config.rails ?? []), ...config.vehicles.filter((v): v is Vehicle => !onFoot(v) && !!v.back)];
  // each arm of the main road over its whole width, up to the far side of the junction
  const bands: Record<Arm, string> = {
    n: `M${x.nl} -10H${x.nr}V${y.wb}H${x.nl}Z`,
    s: `M${x.sl} 552H${x.sr}V${y.wt}H${x.sl}Z`,
    w: `M-10 ${y.wt}V${y.wb}H${Math.max(x.nr, x.sr)}V${y.wt}Z`,
    e: `M1016 ${y.et}V${y.eb}H${Math.min(x.nl, x.sl)}V${y.et}Z`,
  };
  // right of the driver who comes in, just before the stop line
  const signs: Record<Arm, Point> = {
    n: [x.nl - 32, CY - edge.n - 92],
    e: [CX + edge.e + 92, y.et - 32],
    s: big ? [x.sr + bigLightAt(arms.s?.light) + 82, CY + edge.s + 50] : [x.sr + 34, CY + edge.s + (arms.s?.light ? 96 : 84)],
    w: [CX - edge.w - 92, y.wb + 32],
  };
  return (
    <>
      <rect width={WIDTH} height={HEIGHT} fill={ART.pavement} />
      {config.grass?.map(([gx, gy, w, h]) => (
        <rect key={`${gx} ${gy}`} x={gx} y={gy} width={w} height={h} fill={ART.grass} />
      ))}
      {config.buildings?.map(([bx, by, w, h]) => (
        <g key={`${bx} ${by}`}>
          <rect x={bx} y={by} width={w} height={h} fill={ART.roofEdge} />
          <rect x={bx + 7} y={by + 7} width={w - 14} height={h - 14} fill={ART.roof} />
        </g>
      ))}
      {config.trees?.map(([tx, ty, r]) => (
        <Tree key={`${tx} ${ty}`} x={tx} y={ty} r={r} />
      ))}

      <path
        d={kerbs}
        fill={ART.road}
        stroke={ART.kerb}
        strokeWidth={7}
      />
      {config.surface}
      {main && (
        <g fill={ART.signYellow} opacity={step === (config.mainStep ?? 0) ? 0.3 : 0.1}>
          {main.map((arm) => (
            <path key={arm} d={bands[arm]} />
          ))}
        </g>
      )}
      {tracks.length > 0 && (
        <path
          d={tracks
            .flatMap((track) => {
              const { path } = route(track, at, 640, 640);
              return [-14, 14].map((side) => pathData(beside(path, side)));
            })
            .join("")}
          fill="none"
          stroke="#a9b2bb"
          strokeWidth={3}
        />
      )}
      {(["n", "e", "s", "w"] as const).map((arm) => {
        const own = arms[arm];
        const next = own?.lightFrom;
        const light = next && "step" in next && step >= next.step ? next.light : own?.light;
        return (
          own && (
            <g key={arm}>
              <ArmMarkings arm={arm} config={own} at={at} />
              {own.sign && <Sign type={own.sign} x={signs[arm][0]} y={signs[arm][1] + (own.sign === "zoneEnd" ? 14 : 0)} />}
              {light && (
                <g transform={`translate(${lights[arm].join(" ")})${own.bigLight ? ` scale(${BIG_LIGHT})` : ""}`}>
                  <TrafficLight state={light} />
                  {next && "at" in next && (
                    <g data-from={next.at} opacity={0}>
                      <TrafficLight state={next.light} />
                    </g>
                  )}
                </g>
              )}
            </g>
          )
        );
      })}
      {config.standing?.map(({ art, arm, away = false, lane = 1, at: distance }) => {
        const [ox, oy] = OUT[arm];
        const side = (lane - 0.5) * at.laneOf(arm) * (away ? -1 : 1);
        const out = edge[arm] + distance;
        const heading = Math.atan2(oy, ox) / RAD + (away ? 0 : 180);
        return (
          <g
            key={`${arm} ${away} ${lane} ${distance}`}
            transform={`translate(${CX + ox * out + oy * side} ${CY + oy * out - ox * side}) rotate(${heading}) scale(${config.scale})`}
          >
            {art}
          </g>
        );
      })}
      {config.oneWay && (
        <g transform={`translate(${signs.s[0] + 8} ${signs.s[1] + 38})`}>
          <rect x={-32} y={-11} width={64} height={22} rx={3} fill="#1f5fc0" stroke={ART.white} strokeWidth={2} />
          <path d="M-22 0H20M12 -6L21 0L12 6" fill="none" stroke={ART.white} strokeWidth={4} />
        </g>
      )}
      {main && config.plate && (
        <g transform={`translate(${signs.s[0]} ${signs.s[1] + 54})`}>
          <rect x={-23} y={-23} width={46} height={46} rx={4} fill={ART.white} stroke={ART.ink} strokeWidth={2} />
          <path d="M0 -18V18M-18 0H18" stroke={ART.ink} strokeWidth={3} />
          <path
            d={`M${OUT[main[0]].map((v) => v * 18).join(" ")}L0 0L${OUT[main[1]].map((v) => v * 18).join(" ")}`}
            fill="none"
            stroke={ART.ink}
            strokeWidth={9}
          />
        </g>
      )}
      {config.objects}
    </>
  );
}


/** Draws a path like a driver: straight on, or along an arc; `sweep` < 0 turns left. */
function driver(start: Point, startHeading: number) {
  const path: Segment[] = [];
  let [x, y] = start;
  let heading = startHeading;
  return {
    path,
    line(length: number) {
      const to = [x + length * Math.cos(heading * RAD), y + length * Math.sin(heading * RAD)] as const;
      path.push({ type: "line", from: [x, y], to });
      [x, y] = to;
    },
    arc(r: number, sweep: number) {
      if (sweep === 0) return;
      const from = heading - Math.sign(sweep) * 90;
      const center = [x - r * Math.cos(from * RAD), y - r * Math.sin(from * RAD)] as const;
      path.push({ type: "arc", center, r, from, to: from + sweep });
      heading += sweep;
      x = center[0] + r * Math.cos((from + sweep) * RAD);
      y = center[1] + r * Math.sin((from + sweep) * RAD);
    },
  };
}

/** The same route `g` px to the right of it (a rail). */
export function beside(path: readonly Segment[], g: number): Segment[] {
  return path.map((s) => {
    if (s.type === "arc") return { ...s, r: s.r - Math.sign(s.to - s.from) * g };
    const length = segmentLength(s);
    const [dx, dy] = [((s.to[0] - s.from[0]) / length) * g, ((s.to[1] - s.from[1]) / length) * g];
    return { type: "line", from: [s.from[0] - dy, s.from[1] + dx], to: [s.to[0] - dy, s.to[1] + dx] };
  });
}

/** From `start` to `exit` px from the junction's centre. */
function route(v: Rails, at: Layout, start: number, exit: number) {
  const { CY } = at;
  const [ox, oy] = OUT[v.from];
  const [tx, ty] = OUT[v.to];
  const offIn = ((v.lane ?? 1) - 0.5) * at.laneOf(v.from);
  const offOut = ((v.toLane ?? 1) - 0.5) * at.laneOf(v.to);
  // the driver's right is (oy, -ox)
  const drive = driver(
    [CX + ox * start + oy * offIn, CY + oy * start - ox * offIn],
    Math.atan2(-oy, -ox) / RAD,
  );
  const turn = tx * oy - ty * ox; // 1 = right, -1 = left, 0 = straight on or back

  if (v.from === v.to) {
    // wider than the two lanes: a loop inside the junction, then back into the lane
    const extra = Math.acos((offIn + offOut) / (2 * U_TURN_R)) / RAD;
    const back = 2 * U_TURN_R * Math.sin(extra * RAD);
    const deepest = at.edge[v.from] - U_TURN_R;
    drive.line(start - deepest);
    drive.arc(U_TURN_R, -90);
    drive.arc(U_TURN_R, -90 - extra);
    drive.arc(U_TURN_R, extra);
    const turned = drive.path.reduce((sum, s) => sum + segmentLength(s), 0);
    drive.line(exit - deepest - back);
    return { path: drive.path, turned, speed: 105 };
  }
  if (turn === 0) {
    let [done, side, turned] = [-start, 0, 0];
    for (const [from, end, offset] of v.shifts ?? []) {
      const across = offset - side;
      const angle = (2 * Math.atan(Math.abs(across) / (end - from))) / RAD;
      const r = (end - from) / (2 * Math.sin(angle * RAD));
      drive.line(from - done);
      drive.arc(r, Math.sign(across) * angle);
      drive.arc(r, -Math.sign(across) * angle);
      [done, side] = [end, offset];
      turned = drive.path.reduce((sum, s) => sum + segmentLength(s), 0);
    }
    drive.line(exit - done);
    return { path: drive.path, turned, speed: turned ? 120 : 150 };
  }
  const r =
    turn > 0
      ? KERB_R + Math.min(at.laneOf(v.from), at.laneOf(v.to)) / 2
      : Math.max(at.laneOf(v.from), at.laneOf(v.to)) * 1.3;
  // the lane we leave meets the lane we take `offOut` before (right) or after (left) the centre
  drive.line(start - turn * offOut - r);
  drive.arc(r, turn * 90);
  const turned = drive.path.reduce((sum, s) => sum + segmentLength(s), 0);
  drive.line(exit - turn * offIn - r);
  return { path: drive.path, turned, speed: turn > 0 ? 110 : 140 };
}

/** Pulls away, keeps the turning speed until the turn is over, then speeds up. */
export function timing(
  go: number,
  from: number,
  total: number,
  turned: number,
  speed: number,
  pause?: { d: number; until: number },
): MotionKey[] {
  const keys: MotionKey[] =
    go === 0
      ? [{ t: 0, d: from, v: speed * 0.75 }]
      : [
          { t: 0, d: from, v: 50 },
          { t: 1.5, d: from + ROLL, v: 0 },
          { t: go, d: from + ROLL, v: 0 },
        ];
  const moveTo = (distance: number, v: number) => {
    const last = keys[keys.length - 1];
    if (distance <= 0) return;
    keys.push({ t: last.t + (2 * distance) / (last.v + v), d: last.d + distance, v });
  };
  if (pause) {
    moveTo(pause.d - keys[keys.length - 1].d, 0);
    keys.push({ t: pause.until, d: pause.d, v: 0 });
  }
  moveTo(0.65 * speed, speed);
  moveTo(turned - keys[keys.length - 1].d, speed);
  const rest = total - keys[keys.length - 1].d;
  moveTo(rest < 180 ? rest : speed + 260, 260);
  moveTo(total - keys[keys.length - 1].d, 260);
  return keys;
}

function walker(v: Pedestrian, { x, y, edge, CY }: Layout, scale: number): Walker {
  const kerbs: Record<Arm, Partial<Record<Arm, number>>> = {
    n: { w: x.nl, e: x.nr },
    s: { w: x.sl, e: x.sr },
    w: { n: y.wt, s: y.wb },
    e: { n: y.et, s: y.eb },
  };
  const sides = kerbs[v.walks];
  const start = sides[v.from]!;
  const end = Object.values(sides).find((kerb) => kerb !== start)!;
  const side = Math.sign(end - start);
  const from = start + side * ((v.ahead ?? 0) - ON_PAVEMENT);
  const to = end + side * (v.beyond ?? ON_PAVEMENT);
  const out = edge[v.walks] + (WALK[0] + WALK[1]) / 2 + (v.shift ?? 0);
  const point = (across: number): Point =>
    isVertical(v.walks) ? [across, CY + OUT[v.walks][1] * out] : [CX + OUT[v.walks][0] * out, across];
  const total = Math.abs(to - from);
  if (v.stays) {
    return {
      id: v.id,
      onFoot: true,
      art: <g transform={`scale(${scale})`}>{v.art}</g>,
      size: [v.size[0] * scale, v.size[1] * scale],
      path: [{ type: "line", from: point(from), to: point(to) }],
      keys: [{ t: 0, d: 0, v: 0 }],
      waitsAt: 0,
      numberRight: v.numberRight,
    };
  }
  const ramp = 12; // px to reach walking speed and to stop
  const keys: MotionKey[] =
    v.go === 0
      ? [{ t: 0, d: 0, v: WALK_SPEED }]
      : [
          { t: 0, d: 0, v: 0 },
          { t: v.go, d: 0, v: 0 },
          { t: v.go + (2 * ramp) / WALK_SPEED, d: ramp, v: WALK_SPEED },
        ];
  const last = keys[keys.length - 1];
  const slowAt = last.t + (total - ramp - last.d) / WALK_SPEED;
  keys.push({ t: slowAt, d: total - ramp, v: WALK_SPEED });
  keys.push({ t: slowAt + (2 * ramp) / WALK_SPEED, d: total, v: 0 });
  return {
    id: v.id,
    onFoot: true,
    art: <g transform={`scale(${scale})`}>{v.art}</g>,
    size: [v.size[0] * scale, v.size[1] * scale],
    path: [{ type: "line", from: point(from), to: point(to) }],
    keys,
    waitsAt: 0,
    numberRight: v.numberRight,
  };
}

/** One step per vehicle with a caption; those without go together with the one before. */
export function turns(
  vehicles: readonly { id: string; go: number; mark?: LiveStep["mark"]; label?: LiveText; caption?: LiveText }[],
): (LiveStep & { actors: string[] })[] {
  const steps: (LiveStep & { actors: string[] })[] = [];
  for (const v of vehicles) {
    if (v.label && v.caption) {
      // ✓ / ✕ scenes: the first turn is there from the start, even when its vehicle stands for a moment
      const start = v.mark && steps.length === 0 ? 0 : v.go;
      steps.push({ actors: [v.id], mark: v.mark, start, still: v.go + 1.5, label: v.label, caption: v.caption });
    } else {
      steps[steps.length - 1].actors.push(v.id);
    }
  }
  return steps;
}

/** One of the drawings of the same car, see `copyOf`. */
export type Copy = LiveActor & { copyOf: string };

/** Only the body, without the shadow and the lights that stick out, so it hides under the copy above it. */
function Hidden({ id, size: [length, width], children }: { id: string; size: Point; children: ReactNode }) {
  return (
    <>
      <clipPath id={id}>
        <rect x={-length / 2 + 1} y={-width / 2 + 1} width={length - 2} height={width - 2} rx={16} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
    </>
  );
}

/** An invisible double that carries the number of a vehicle's second turn. */
export type SecondTurn = LiveActor & { secondTurnOf: string };

/** Rolls up to its place and stays there. */
const STANDS: readonly MotionKey[] = [
  { t: 0, d: 0, v: 50 },
  { t: 1.5, d: ROLL, v: 0 },
];
/** A last turn in which nobody drives stays this long, so its caption can be read. */
const READING = 3.5;

const BLINKER = { "1": "right", "-1": "left", "0": undefined } as const;

export function crossroad(config: CrossroadConfig): LiveScene {
  const at = layout(config);
  // people also cross where there is no crosswalk, so vehicles wait before them there too
  const waitGap = (arm: Arm) =>
    config.vehicles.some((v) => onFoot(v) && v.walks === arm) ? STOP_LINE + 8 : stopGap(config.arms[arm]);
  const actors = config.vehicles.flatMap((v): LiveActor[] => {
    if (onFoot(v)) return [walker(v, at, config.scale)];
    const size = [v.size[0] * config.scale, v.size[1] * config.scale] as const;
    const tail = v.back ? size[0] : 0;
    const start = at.edge[v.from] + waitGap(v.from) + size[0] / 2 + ROLL + tail - (v.ahead ?? 0);
    const { path, turned, speed } = route(
      v,
      at,
      start,
      (isVertical(v.to) ? Math.max(at.CY, HEIGHT - at.CY) : CX) + size[0] / 2 + tail + 10,
    );
    const total = path.reduce((sum, s) => sum + segmentLength(s), 0);
    const [[ox, oy], [tx, ty]] = [OUT[v.from], OUT[v.to]];
    const turn = v.from === v.to ? -1 : tx * oy - ty * ox;
    const keys = v.stays ? STANDS.map((k) => ({ ...k, d: k.d + tail })) : timing(
      v.go,
      tail,
      total,
      turned,
      speed,
      v.pause && { d: start - v.pause.at, until: v.pause.until },
    );
    const front: LiveActor = {
      id: v.id,
      art: (
        <g transform={`scale(${config.scale})`}>
          {v.copyOf && v.copyOf !== v.id ? (
            <Hidden id={`live-${v.id}`} size={v.size}>
              {v.art}
            </Hidden>
          ) : (
            v.art
          )}
        </g>
      ),
      size,
      path,
      keys,
      ...(v.copyOf && { copyOf: v.copyOf }),
      waitsAt: tail + ROLL,
      numberRight: v.numberRight,
      blinker: BLINKER[String(turn) as keyof typeof BLINKER],
    };
    if (v.pause) {
      const again: SecondTurn = {
        ...front,
        id: `${v.id}-again`,
        art: null,
        blinker: undefined,
        numberRight: !v.numberRight,
        secondTurnOf: v.id,
      };
      return [front, again];
    }
    if (!v.back) return [front];
    return [
      front,
      {
        ...front,
        id: `${v.id}-back`,
        partOf: v.id,
        art: <g transform={`scale(${config.scale})`}>{v.back}</g>,
        keys: keys.map((k) => ({ ...k, d: k.d - tail })),
        waitsAt: ROLL,
      },
    ];
  });
  const second = config.vehicles.flatMap((v) =>
    !onFoot(v) && v.pause ? [{ ...v.pause, id: `${v.id}-again`, go: v.pause.until }] : [],
  );
  const steps = turns([...config.vehicles, ...second]);
  return {
    duration: Math.max(
      ...actors.map((a) => a.keys[a.keys.length - 1].t),
      ...config.vehicles.map((v) => (v.stays ? v.go + READING : 0)),
    ),
    renderWorld: (step) => <World config={config} at={at} step={step} />,
    // the copy that drives first is drawn last, on top of the others
    actors: actors.some((a) => "copyOf" in a) ? actors.reverse() : actors,
    steps,
  };
}
