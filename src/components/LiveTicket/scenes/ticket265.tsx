import { ART } from "../art";
import { SideRoad } from "../crossings";
import { treeRow } from "../placesC";
import { WarningSign } from "../roadside";
import { roadway } from "../roadway";
import { BLUE_CAR, truck } from "../vehicles";

/** Ticket 265, copied from its photo: the lorry turns left onto a dirt road, and the car wants to pass it on the gravel beside the road. */
export default roadway({
  lane: 80,
  oncoming: 1,
  ours: 1,
  centreY: 240,
  centre: "dashed",
  country: true,
  scale: 0.62,
  trees: [...treeRow(70, 0, 440), ...treeRow(70, 680), ...treeRow(460, 330)],
  objects: (
    <>
      <SideRoad x={560} edge={160} width={110} fill="#a89c80" up />
      <WarningSign x={180} y={440}>
        <path d="M0 -20L9 -8H5V27H-5V-8H-9Z" fill={ART.ink} />
        <path d="M-18 10H0" stroke={ART.ink} strokeWidth={5} />
      </WarningSign>
    </>
  ),
  vehicles: [
    {
      id: "car",
      ...BLUE_CAR,
      x: 170,
      y: 284,
      forbidden: [[200, 400, 338], [700, 900, 284]],
      go: 4.8,
      still: 1.2,
      mark: "stop",
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "გვერდულაზე მოძრაობა აკრძალულია, ამიტომ ლურჯი სატვირთოს მოხვევას ელოდება.",
        en: "Driving on the shoulder is forbidden, so the blue car waits for the lorry to turn.",
        ru: "Ехать по обочине запрещено, поэтому синий ждёт, пока грузовик повернёт.",
      },
    },
    {
      id: "lorry",
      ...truck({ cab: "#c8323a", bed: "#a9b0b7", inside: "#bcc3ca", box: true }),
      x: 430,
      y: 265,
      heading: 0,
      moves: [30, [100, -90]],
      traffic: true,
      blinker: "left",
      go: 2.2,
    },
  ],
});
