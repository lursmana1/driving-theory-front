/**
 * Top-down drawings shared by live tickets. They are pictures like the ticket photos, so their colours are fixed
 * and don't follow the theme. Vehicles: centre at (0, 0), facing right, 1 m ≈ 28 px.
 */
export const ART = {
  road: "#39434f",
  marking: "#e9edf1",
  kerb: "#b4bcc5",
  pavement: "#8f99a5",
  roof: "#5d6874",
  roofEdge: "#4c5662",
  grass: "#4c8a55",
  tree: "#35703f",
  treeLight: "#47874f",
  glass: "#18212c",
  shadow: "rgb(0 0 0 / 0.28)",
  headlight: "#fff4c8",
  blinker: "#ffb01f",
  brake: "#ff4242",
  beacon: "#3d8bff",
  signRed: "#d6343a",
  signYellow: "#f4c430",
  go: "#1f9d55",
  route: "#f4c430",
  white: "#ffffff",
  ink: "#111820",
} as const;

/** Brake lights and blinkers; the player switches them by `data-light`. */
function Lights({ back, front, half }: { back: number; front: number; half: number }) {
  return (
    <>
      {[-half, half - 12].map((y) => (
        <rect key={y} x={front - 5} y={y} width={6} height={12} rx={3} fill={ART.headlight} />
      ))}
      <g data-light="brake">
        {[-half, half - 12].map((y) => (
          <rect key={y} x={back - 1} y={y} width={6} height={12} rx={3} fill={ART.brake} />
        ))}
      </g>
      {(["left", "right"] as const).map((side) => (
        <g key={side} data-light={side} opacity={0}>
          {[back + 6, front - 9].map((x) => (
            <circle key={x} cx={x} cy={side === "left" ? -half + 1 : half - 1} r={7} fill={ART.blinker} />
          ))}
        </g>
      ))}
    </>
  );
}

export function Car({ body, roof }: { body: string; roof: string }) {
  return (
    <>
      <rect x={-60} y={-21} width={126} height={52} rx={18} fill={ART.shadow} />
      <rect x={-62} y={-26} width={124} height={52} rx={17} fill={body} />
      <path d="M-40 -20H30Q40 0 30 20H-40Q-47 0 -40 -20Z" fill={ART.glass} />
      <rect x={-28} y={-20} width={42} height={40} rx={8} fill={roof} />
      <Lights back={-62} front={62} half={23} />
    </>
  );
}

/** `beacon={false}`: the blue lamps are off (no flashing). */
export function Ambulance({ beacon = true }: { beacon?: boolean } = {}) {
  return (
    <>
      <rect x={-76} y={-25} width={156} height={62} rx={14} fill={ART.shadow} />
      <rect x={-78} y={-31} width={156} height={62} rx={13} fill="#f4f6f8" />
      <path d="M44 -25H60Q69 0 60 25H44Z" fill={ART.glass} />
      <path d="M-70 -24H34M-70 24H34" stroke={ART.signRed} strokeWidth={7} />
      <path d="M-28 -15V15M-43 0H-13" stroke={ART.signRed} strokeWidth={11} />
      <rect x={18} y={-27} width={16} height={54} rx={5} fill={ART.ink} />
      <rect data-beacon={beacon ? 0 : undefined} x={19} y={-26} width={14} height={25} rx={4} fill={beacon ? ART.beacon : "#4f6587"} />
      <rect data-beacon={beacon ? 1 : undefined} x={19} y={1} width={14} height={25} rx={4} fill={beacon ? ART.beacon : "#4f6587"} />
      <Lights back={-78} front={78} half={27} />
    </>
  );
}

/** Tipper truck (open body); with `box` a closed lorry. */
export function Truck({
  cab = "#2f6fc4",
  bed = "#4b5058",
  inside = "#33373d",
  box = false,
}: {
  cab?: string;
  bed?: string;
  inside?: string;
  box?: boolean;
}) {
  return (
    <>
      <rect x={-106} y={-28} width={216} height={68} rx={10} fill={ART.shadow} />
      <rect x={-108} y={-34} width={156} height={68} rx={5} fill={bed} />
      {box ? (
        <path d="M-100 -26H40M-100 26H40" stroke={inside} strokeWidth={3} />
      ) : (
        <>
          <rect x={-100} y={-26} width={140} height={52} rx={3} fill={inside} />
          <path d="M-65 -26V26M-30 -26V26M5 -26V26" stroke={bed} strokeWidth={5} />
        </>
      )}
      <rect x={54} y={-32} width={54} height={64} rx={9} fill={cab} />
      <path d="M86 -26H97Q103 0 97 26H86Z" fill={ART.glass} />
      <Lights back={-108} front={108} half={29} />
    </>
  );
}

export function Bus() {
  return (
    <>
      <rect x={-113} y={-28} width={230} height={68} rx={12} fill={ART.shadow} />
      <rect x={-115} y={-34} width={230} height={68} rx={11} fill="#f0b323" />
      <path d="M98 -28H107Q112 0 107 28H98Z" fill={ART.glass} />
      <path d="M-102 -29H90M-102 29H90" stroke={ART.glass} strokeWidth={5} />
      <g fill="#d99c12">
        <rect x={-80} y={-17} width={46} height={34} rx={5} />
        <rect x={18} y={-17} width={46} height={34} rx={5} />
      </g>
      <Lights back={-115} front={115} half={29} />
    </>
  );
}

/** Minibus. */
export function Van() {
  return (
    <>
      <rect x={-74} y={-24} width={152} height={60} rx={14} fill={ART.shadow} />
      <rect x={-76} y={-30} width={152} height={60} rx={13} fill="#f7cf1d" />
      <path d="M38 -24H56Q65 0 56 24H38Z" fill={ART.glass} />
      <path d="M-64 -26H28M-64 26H28" stroke={ART.glass} strokeWidth={4} />
      <path d="M-50 -14V14M-25 -14V14M0 -14V14" stroke="#d9b00d" strokeWidth={5} />
      <Lights back={-76} front={76} half={27} />
    </>
  );
}

export function Police({ beacon = true }: { beacon?: boolean }) {
  return (
    <>
      <Car body="#f4f6f8" roof="#e3e8ed" />
      <path d="M-56 -23H56M-56 23H56" stroke={ART.beacon} strokeWidth={4} />
      <rect x={-12} y={-22} width={13} height={44} rx={4} fill={ART.ink} />
      {[-21, 1].map((y, i) => (
        <rect
          key={y}
          data-beacon={beacon ? i : undefined}
          x={-11}
          y={y}
          width={11}
          height={20}
          rx={3}
          fill={beacon ? ART.beacon : "#4f6587"}
        />
      ))}
    </>
  );
}

export function Motorcycle({ body = ART.signRed, sidecar = false }: { body?: string; sidecar?: boolean }) {
  return (
    <>
      <ellipse cx={3} cy={6} rx={42} ry={14} fill={ART.shadow} />
      <rect x={-42} y={-5} width={84} height={10} rx={5} fill={ART.ink} />
      {sidecar && (
        <>
          <path d="M-14 6V30M14 6V30" stroke={ART.ink} strokeWidth={5} />
          <rect x={-30} y={20} width={66} height={28} rx={12} fill={body} />
          <circle cx={-8} cy={34} r={11} fill={ART.ink} />
        </>
      )}
      <rect x={-22} y={-9} width={50} height={18} rx={8} fill={body} />
      <path d="M20 -19V19" stroke={ART.ink} strokeWidth={5} strokeLinecap="round" />
      <path d="M18 -16L-8 -12V12L18 16" fill="none" stroke={ART.white} strokeWidth={8} strokeLinejoin="round" />
      <ellipse cx={-9} rx={12} ry={17} fill={ART.white} />
      <circle cx={1} r={11} fill={ART.ink} />
      <circle cx={38} r={4} fill={ART.headlight} />
      <rect data-light="brake" x={-43} y={-5} width={5} height={10} rx={2} fill={ART.brake} />
    </>
  );
}

export function Bicycle() {
  return (
    <>
      <ellipse cx={3} cy={5} rx={36} ry={11} fill={ART.shadow} />
      <rect x={-36} y={-2.5} width={72} height={5} rx={2.5} fill={ART.ink} />
      <path d="M-14 0H18" stroke={ART.beacon} strokeWidth={5} />
      <path d="M16 -16V16" stroke={ART.ink} strokeWidth={4} strokeLinecap="round" />
      <path d="M14 -13L-8 -10V10L14 13" fill="none" stroke="#e3e8ed" strokeWidth={7} strokeLinejoin="round" />
      <ellipse cx={-8} rx={10} ry={14} fill="#e3e8ed" />
      <circle cx={2} r={9} fill="#f08c2e" />
    </>
  );
}

export function Quad() {
  return (
    <>
      <rect x={-36} y={-18} width={78} height={46} rx={10} fill={ART.shadow} />
      <g fill={ART.ink}>
        {[-24, 10].map((y) => (
          <g key={y}>
            <rect x={-38} y={y} width={26} height={14} rx={5} />
            <rect x={14} y={y} width={26} height={14} rx={5} />
          </g>
        ))}
      </g>
      <rect x={-34} y={-13} width={70} height={26} rx={9} fill={ART.signRed} />
      <path d="M14 -15L-8 -11V11L14 15" fill="none" stroke={ART.white} strokeWidth={8} strokeLinejoin="round" />
      <ellipse cx={-8} rx={11} ry={16} fill={ART.white} />
      <circle cx={2} r={10} fill="#b3282e" />
      <rect data-light="brake" x={-37} y={-6} width={5} height={12} rx={2} fill={ART.brake} />
    </>
  );
}

/** Half of a tram, nose to the right; the back half is the same drawing turned round. */
export function TramPart({ back = false }: { back?: boolean }) {
  return (
    <g transform={back ? "scale(-1 1)" : undefined}>
      <rect x={-64} y={-26} width={132} height={64} rx={10} fill={ART.shadow} />
      <path d="M-66 -32H42Q66 -28 66 0Q66 28 42 32H-66Z" fill={ART.signRed} />
      <path d="M-66 -24H36V24H-66Z" fill="#f2f4f6" />
      <path d="M44 -23Q58 -20 58 0Q58 20 44 23Z" fill={ART.glass} />
      <rect x={-52} y={-13} width={70} height={26} rx={4} fill="#cfd6dd" />
      <path d="M-66 -28V28" stroke={ART.ink} strokeWidth={5} />
    </g>
  );
}

type ArrowName = "left" | "up" | "right" | "upLeft" | "upRight";

/** Lit lamps; a lamp with arrows counts only for those directions. `section`: the extra one at the side, dark without `lit`. */
type LightProps = {
  red?: boolean | ArrowName;
  yellow?: boolean | "flashing";
  green?: boolean | ArrowName;
  section?: { side: "left" | "right"; lit?: ArrowName };
};

const LIGHTS = {
  off: {},
  green: { green: true },
  greenLeft: { green: true, section: { side: "left", lit: "left" } },
  greenRight: { green: true, section: { side: "right", lit: "right" } },
  /** Green arrows in the main light, the extra section is dark. */
  arrowsUpRight: { green: "upRight", section: { side: "left" } },
  arrowsUpLeft: { green: "upLeft", section: { side: "right" } },
  yellow: { yellow: true },
  yellowFlashing: { yellow: "flashing" },
  red: { red: true },
  redYellow: { red: true, yellow: true },
  redLeft: { red: true, section: { side: "left", lit: "left" } },
  redUp: { red: true, section: { side: "right", lit: "up" } },
  redRight: { red: true, section: { side: "right", lit: "right" } },
} satisfies Record<string, LightProps>;

export type TrafficLightState = keyof typeof LIGHTS;

const DARK_LAMP = "#3b444f";
const GREEN_LAMP = "#35d06a";

/** Drawn inside a lamp; only readable on a `big` light. */
const LAMP_ARROWS: Record<ArrowName, string> = {
  left: "M5 0H-5M-1.5 -3.5L-5 0L-1.5 3.5",
  up: "M0 5V-5M-3.5 -1.5L0 -5L3.5 -1.5",
  right: "M-5 0H5M1.5 -3.5L5 0L1.5 3.5",
  upLeft: "M2 5.5V-5M-0.8 -2.2L2 -5L4.8 -2.2M2 2H-5.2M-2.6 -0.6L-5.2 2L-2.6 4.6",
  upRight: "M-2 5.5V-5M-4.8 -2.2L-2 -5L0.8 -2.2M-2 2H5.2M2.6 -0.6L5.2 2L2.6 4.6",
};

function Lamp({ y, color, lit = false }: { y: number; color: string; lit?: boolean | ArrowName }) {
  const arrow = typeof lit === "string";
  return (
    <g transform={`translate(0 ${y})`}>
      <circle r={7.5} fill={lit && !arrow ? color : arrow ? "#0a0e13" : DARK_LAMP} />
      {arrow && (
        <path
          transform="scale(1.2)"
          d={LAMP_ARROWS[lit]}
          fill="none"
          stroke={color}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}

export function LightHead({ red, yellow, green, section }: LightProps) {
  const lit = section?.lit;
  return (
    <>
      <rect x={-13} y={-30} width={26} height={60} rx={7} fill={ART.ink} stroke={ART.kerb} strokeWidth={2} />
      <Lamp y={-18} color={ART.brake} lit={red} />
      <Lamp y={0} color={ART.blinker} lit={yellow === true} />
      {yellow === "flashing" && (
        <g data-flash>
          <circle r={11.5} fill={ART.blinker} opacity={0.4} />
          <circle r={7.5} fill={ART.blinker} />
        </g>
      )}
      <Lamp y={18} color={GREEN_LAMP} lit={green} />
      {section && (
        <g transform={`translate(${section.side === "left" ? -26 : 26} 18)`}>
          <rect x={-13} y={-13} width={26} height={25} rx={6} fill={ART.ink} stroke={ART.kerb} strokeWidth={2} />
          {lit ? (
            <path
              transform={`rotate(${lit === "left" ? 180 : lit === "up" ? -90 : 0})`}
              d="M-8 0H7M1 -7L8 0L1 7"
              fill="none"
              stroke={GREEN_LAMP}
              strokeWidth={4.5}
            />
          ) : (
            <circle r={7.5} fill={DARK_LAMP} />
          )}
        </g>
      )}
    </>
  );
}

export function TrafficLight({ state }: { state: TrafficLightState }) {
  return <LightHead {...LIGHTS[state]} />;
}

/** Light for trams and buses with a lane of their own: three lamps above, one below. */
export function TramLight({ top, bottom }: { top: readonly [boolean, boolean, boolean]; bottom: boolean }) {
  const lamp = (lit: boolean) => (lit ? ART.signYellow : DARK_LAMP);
  return (
    <>
      <path
        d="M-30 -24H30V0H13V22H-13V0H-30Z"
        fill={ART.ink}
        stroke={ART.kerb}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      {top.map((lit, i) => (
        <circle key={i} cx={(i - 1) * 19} cy={-12} r={7.5} fill={lamp(lit)} />
      ))}
      <circle cy={10} r={7.5} fill={lamp(bottom)} />
    </>
  );
}

const ONLY_ARROWS = {
  right: "M-9 15V-4H11M4 -11L12 -4L4 3",
  upRight: "M-6 17V-14M-13 -7L-6 -15L1 -7M-6 4H13M7 -3L14 4L7 11",
  up: "M0 17V-14M-8 -6L0 -15L8 -6",
  left: "M9 15V-4H-11M-4 -11L-12 -4L-4 3",
  leftRight: "M0 17V-3M-15 -3H15M-9 -10L-16 -3L-9 4M9 -10L16 -3L9 4",
};

/** Blue round sign: only the directions of the arrow are allowed. `stand`: a temporary one, on a stand on the road. */
export function OnlySign({ x, y, way, stand }: { x: number; y: number; way: keyof typeof ONLY_ARROWS; stand?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke={ART.white} strokeWidth={5}>
      {stand && <path d="M0 25V42M-22 43H22" stroke={ART.kerb} strokeWidth={6} />}
      <circle r={25} fill="#1f5fc0" strokeWidth={2.5} />
      <path d={ONLY_ARROWS[way]} />
    </g>
  );
}

export function Tree({ x, y, r = 28 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={5} cy={6} r={r} fill={ART.shadow} />
      <circle r={r} fill={ART.tree} />
      <circle cx={-r * 0.22} cy={-r * 0.25} r={r * 0.6} fill={ART.treeLight} />
    </g>
  );
}
