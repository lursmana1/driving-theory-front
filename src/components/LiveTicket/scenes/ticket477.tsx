import { ART, TrafficLight } from "../art";
import { crossroad } from "../crossroad";
import { RED_CAR, TRAM } from "../vehicles";

/**
 * Ticket 477, copied from its photo: the tram tracks run beside the road, behind a strip of grass. The red car has green, turns right and has
 * to cross them.
 */
export default crossroad({
  lanes: [58, 54],
  scale: 0.68,
  arms: {
    n: { in: 2, out: 2, centre: "solid", crosswalk: true },
    e: { crosswalk: true },
    s: { in: 2, out: 2, dividers: "none" },
    w: { crosswalk: true, light: "green" },
  },
  centreY: 130,
  grass: [[0, 188, 340, 80]],
  buildings: [
    [0, 0, 330, 56],
    [676, 0, 330, 56],
    [690, 196, 316, 62],
  ],
  trees: [
    [80, 226, 24],
    [220, 226, 24],
    [300, 480, 24],
    [860, 480, 28],
  ],
  surface: (
    <>
      <path
        d="M-10 278H353A34 34 0 0 0 387 244H619A34 34 0 0 0 653 278H1016V412H653A34 34 0 0 0 619 446H387A34 34 0 0 0 353 412H-10Z"
        fill={ART.road}
      />
      <path
        d="M-10 278H353A34 34 0 0 0 387 244M619 244A34 34 0 0 0 653 278H1016M1016 412H653A34 34 0 0 0 619 446M387 446A34 34 0 0 0 353 412H-10"
        fill="none"
        stroke={ART.kerb}
        strokeWidth={7}
      />
      <path d="M391 262H503M503 460H615M503 460V552M561 460V552" stroke={ART.marking} strokeWidth={6} />
      <path d="M445 452V552" stroke={ART.marking} strokeWidth={5} strokeDasharray="30 22" />
      <g transform="translate(652 478)">
        <TrafficLight state="red" />
      </g>
    </>
  ),
  vehicles: [
    {
      id: "tram1",
      ...TRAM,
      from: "e",
      to: "w",
      lane: -2.91,
      toLane: -2.91,
      numberRight: true,
      go: 0,
      label: { ka: "ტრამვაები", en: "Trams", ru: "Трамваи" },
      caption: {
        ka: "ტრამვაებისთვის გზა გახსნილია, ამიტომ მსუბუქი ორივეს უთმობს.",
        en: "The way is open for the trams, so the car gives way to both of them.",
        ru: "Для трамваев движение открыто, поэтому легковой уступает обоим.",
      },
    },
    {
      id: "tram2",
      ...TRAM,
      from: "w",
      to: "e",
      lane: 4.87,
      toLane: 4.87,
      numberRight: true,
      go: 0,
    },
    {
      id: "car",
      ...RED_CAR,
      from: "w",
      to: "s",
      toLane: 2,
      go: 3,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქს მწვანე უნთია, მაგრამ მოხვევისას ტრამვაებს ხელი არ უნდა შეუშალოს.",
        en: "The car has green, but its turn must not get in the trams' way.",
        ru: "Легковому горит зелёный, но при повороте он не должен мешать трамваям.",
      },
    },
  ],
});
