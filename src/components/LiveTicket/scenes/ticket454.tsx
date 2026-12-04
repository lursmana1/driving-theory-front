import { ART } from "../art";
import { Motorway, MotorwaySign, treeRow } from "../placesC";
import { roadway } from "../roadway";
import { truck, WHITE_CAR } from "../vehicles";

/**
 * Ticket 454, copied from its photo (the bend left out): a motorway exit with a deceleration lane. The lorry is in the third
 * lane, the white car wants to reach the exit straight from the second one.
 */
export default roadway({
  lane: 72,
  oncoming: 0,
  ours: 3,
  centreY: 130,
  country: true,
  scale: 0.64,
  trees: treeRow(500, 200, 760),
  surface: (
    <>
      <Motorway top={130} bottom={346} />
      <path d="M400 340C470 340 500 420 580 420H1016V340Z" fill={ART.road} />
      <path d="M380 385C450 385 480 424 580 424H1016" fill="none" stroke={ART.kerb} strokeWidth={6} />
    </>
  ),
  markings: (
    <>
      <path d="M6 202H1006M6 274H1006" strokeDasharray="30 22" />
      <path d="M0 136H1006M0 340H400C470 340 500 412 580 412H1006" fill="none" />
      <path d="M540 344H890" strokeWidth={6} strokeDasharray="12 12" />
      <path d="M900 344H1006M900 344L1006 362" />
    </>
  ),
  objects: (
    <>
      <MotorwaySign x={110} y={468} />
      <g transform="translate(880 480)">
        <rect x={-62} y={-32} width={124} height={64} rx={5} fill="#1f5fc0" stroke={ART.white} strokeWidth={3} />
        <path d="M-46 -14H4M-46 0H-4M-46 14H4" stroke={ART.white} strokeWidth={5} />
        <path d="M20 14L44 -12M26 -13H45V6" fill="none" stroke={ART.white} strokeWidth={6} />
      </g>
    </>
  ),
  vehicles: [
    {
      id: "lorry",
      ...truck({ cab: "#c8323a", bed: "#8d8178", inside: "#a39789", box: true }),
      x: 360,
      y: 166,
      shifts: [[410, 690, 238]],
      forbidden: [],
      blinker: "right",
      go: 0,
      mark: "stop",
      label: { ka: "სატვირთო", en: "Lorry", ru: "Грузовик" },
      caption: {
        ka: "სატვირთოს მეორე ზოლის იქით მოძრაობა ეკრძალება: მარჯვნივ უნდა გადავიდეს.",
        en: "The lorry may not drive beyond the second lane: it has to move to the right.",
        ru: "Грузовику нельзя ехать дальше второй полосы: он должен перестроиться вправо.",
      },
    },
    {
      id: "white",
      ...WHITE_CAR,
      x: 120,
      y: 238,
      shifts: [[150, 430, 310], [520, 800, 380]],
      forbidden: [[440, 960, 380]],
      blinker: "right",
      go: 3.6,
      still: 4.4,
      mark: "stop",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "გასასვლელში მეორე ზოლიდან ნუ შეხვალ: ჯერ განაპირა მარჯვენა ზოლში გადადი.",
        en: "Don't leave from the second lane: move to the right lane first.",
        ru: "Не уходи на съезд со второй полосы: сначала займи крайнюю правую.",
      },
    },
  ],
});
