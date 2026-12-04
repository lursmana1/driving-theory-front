import { ART, Truck } from "../art";
import { TowRope } from "../lorries";
import { Distance, TownEndSign, WarningTriangle } from "../roadside";
import { roadway } from "../roadway";
import { MOTORCYCLE, RED_CAR, SIDECAR } from "../vehicles";

/**
 * Ticket 312, copied from its photo: a motorcycle without a sidecar tows another one round a broken-down truck, which
 * is forbidden; and whoever goes round an obstacle may not be overtaken by the red car.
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
    [50, 79, 37],
    [176, 55, 34],
    [286, 42, 31],
    [398, 72, 35],
    [510, 61, 36],
    [619, 53, 33],
    [738, 42, 40],
    [860, 79, 31],
    [640, 460, 32],
    [761, 491, 32],
    [872, 461, 40],
  ],
  objects: (
    <>
      <g transform="translate(710 279) scale(0.62)">
        <Truck cab="#3f78d0" bed="#5a5f66" inside="#a5523c" />
        {[-102, 98].map((x) => (
          <g key={x} fill={ART.blinker}>
            <circle cx={x} cy={-32} r={7} />
            <circle cx={x} cy={32} r={7} />
          </g>
        ))}
      </g>
      <WarningTriangle x={250} y={296} />
      <TownEndSign x={150} y={450} names={["ანანური", "ANANURI"]} />
      <Distance from={250} to={643} y={392} text="30 m" />
    </>
  ),
  vehicles: [
    {
      id: "moto",
      ...MOTORCYCLE,
      x: 470,
      y: 275,
      parked: true,
      stays: true,
      forbidden: [[475, 645, 228], [775, 945, 275]],
      go: 0,
      still: 1.5,
      mark: "stop",
      label: { ka: "მოტოციკლები", en: "Motorcycles", ru: "Мотоциклы" },
      caption: {
        ka: "მოტოციკლით ბუქსირება გვერდითი მისაბმელის გარეშე აკრძალულია.",
        en: "Towing with a motorcycle that has no sidecar is forbidden.",
        ru: "Буксировать мотоциклом без бокового прицепа запрещено.",
      },
    },
    {
      id: "towed",
      art: (
        <>
          <TowRope from={40} length={66} />
          {SIDECAR.art}
        </>
      ),
      size: SIDECAR.size,
      x: 378,
      y: 275,
      parked: true,
      stays: true,
      forbidden: [[475, 645, 228], [775, 945, 275]],
      go: 0,
    },
    {
      id: "red",
      ...RED_CAR,
      x: 130,
      y: 279,
      stays: true,
      forbidden: [[135, 371, 213], [770, 1006, 279]],
      go: 3.4,
      mark: "stop",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "ვინც დაბრკოლებას გვერდს უვლის, მისი გასწრება აკრძალულია.",
        en: "Whoever is going round an obstacle may not be overtaken.",
        ru: "Того, кто объезжает препятствие, обгонять запрещено.",
      },
    },
  ],
});
