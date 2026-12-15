import type {
  YardMapArrow,
  YardMapFillKind,
  YardMap as YardMapData,
  YardMapBox,
} from "@/data/yardExam/yardMaps";
import type { YardOrderStepData } from "./YardOrderSteps";

const LINE = 7;
const BADGE_RADIUS = 34;
const BADGE_FONT = 40;
/** A badge keeps this distance from the plan's left and top edge, or the SVG would cut it. */
const BADGE_INSET = BADGE_RADIUS + LINE / 2;
/** One plan per page, so a fixed pattern id cannot clash. */
const HATCH_ID = "yard-map-hatch";

/** Surfaces under the markings. The hatch's lines come from its pattern; its class only drops the outline. */
const FILL_CLASS = {
  grass: "fill-success stroke-none opacity-70",
  pavement: "fill-stage-line stroke-none",
  pitch: "fill-stage-deep stroke-none",
  building: "fill-surface-strong stroke-none",
  plain: "fill-stage-raised stroke-none",
  court: "fill-warning stroke-none opacity-80",
  water: "fill-accent stroke-none opacity-50",
  hatch: "stroke-none",
} satisfies Record<YardMapFillKind, string>;

/** A painted arrow, drawn pointing up from its tip, then turned. */
function PaintedArrow({ x, y, angle, size = 1 }: YardMapArrow) {
  return (
    <path
      d="M0 0V44M-14 14L0 0L14 14"
      transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`}
    />
  );
}

type StartProps = NonNullable<YardMapData["start"]> & { label: string };

/** Where the drive begins, as the schemes mark it. */
function StartSpot({ x, y, rx, ry, label }: StartProps) {
  return (
    <g>
      <ellipse
        cx={x}
        cy={y}
        rx={rx}
        ry={ry}
        strokeDasharray="10 12"
        className="stroke-stage-highlight"
      />
      <text
        x={x}
        y={y}
        dy="0.35em"
        textAnchor="middle"
        fontSize={BADGE_FONT}
        className="fill-stage-highlight stroke-none font-bold"
      >
        {label}
      </text>
    </g>
  );
}

type AreaProps = {
  /** The element's areas; the first carries the number (most elements have one). */
  boxes: YardMapBox[];
  position: number;
  /** First y the plan shows. */
  top: number;
};

/** One element's areas, tinted, with its number in the driving order. */
function ElementArea({ boxes, position, top }: AreaProps) {
  const [box] = boxes;
  const badgeX = Math.max(box.x, BADGE_INSET);
  const badgeY = Math.max(box.y, top + BADGE_INSET);
  return (
    <g>
      {boxes.map((area) => (
        <rect
          key={`${area.x} ${area.y}`}
          x={area.x}
          y={area.y}
          width={area.w}
          height={area.h}
          rx={18}
          className="fill-accent stroke-accent"
          fillOpacity={0.1}
          strokeDasharray="18 12"
        />
      ))}
      <circle
        cx={badgeX}
        cy={badgeY}
        r={BADGE_RADIUS}
        className="fill-accent stroke-stage-fg"
      />
      <text
        x={badgeX}
        y={badgeY}
        dy="0.35em"
        textAnchor="middle"
        fontSize={BADGE_FONT}
        className="fill-on-accent stroke-none font-bold"
      >
        {position}
      </text>
    </g>
  );
}

type YardPlanProps = {
  map: YardMapData;
  /** The yard's elements in driving order; the numbers on the plan follow it. */
  steps: YardOrderStepData[];
  /** Accessible name; leave it out where the plan is only a picture. */
  title?: string;
  startLabel?: string;
  /** Fill the frame and cut off what doesn't fit, from the top of the yard. */
  cropped?: boolean;
  className: string;
};

/** Our own drawing of one exam yard: the markings seen from above, each element tinted and numbered. */
export default function YardPlan({
  map,
  steps,
  title,
  startLabel,
  cropped = false,
  className,
}: YardPlanProps) {
  const { top = 0, width, height, ground, fills, trees } = map;
  const { solid, dashed, dotted, arrows, start } = map;
  return (
    <svg
      viewBox={`0 ${top} ${width} ${height}`}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      preserveAspectRatio={cropped ? "xMidYMin slice" : undefined}
      className={`fill-none stroke-stage-fg ${className}`}
      strokeWidth={LINE}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <pattern
          id={HATCH_ID}
          width={18}
          height={18}
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <path d="M0 0V18" className="stroke-stage-fg" strokeWidth={4} />
        </pattern>
      </defs>
      <g aria-hidden>
        <path d={ground} className="fill-stage-raised stroke-none" />
        {fills.map((fill) => (
          <path
            key={fill.d}
            d={fill.d}
            fill={fill.kind === "hatch" ? `url(#${HATCH_ID})` : undefined}
            fillRule="evenodd"
            className={FILL_CLASS[fill.kind]}
          />
        ))}
        {trees.map((tree) => (
          <circle
            key={`${tree.x} ${tree.y}`}
            cx={tree.x}
            cy={tree.y}
            r={tree.r}
            className="fill-stage-deep stroke-none opacity-45"
          />
        ))}
        {solid.map((d) => (
          <path key={d} d={d} />
        ))}
        {dashed.map((d) => (
          <path key={d} d={d} strokeDasharray="22 16" />
        ))}
        {dotted.map((d) => (
          <path key={d} d={d} strokeDasharray="1 16" strokeWidth={LINE * 1.6} />
        ))}
        {arrows.map((arrow) => (
          <PaintedArrow key={`${arrow.x} ${arrow.y}`} {...arrow} />
        ))}
        {start && startLabel && <StartSpot {...start} label={startLabel} />}
        {steps.map((step, index) => (
          <ElementArea
            key={step.id}
            boxes={[map.elements[step.id], ...(map.moreAreas?.[step.id] ?? [])]}
            position={index + 1}
            top={top}
          />
        ))}
      </g>
    </svg>
  );
}
