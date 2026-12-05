import { crossroad } from "../crossroad";
import { MAN_DARK, WOMAN_DARK } from "../people";
import { AMBULANCE_OFF, BOX_TRUCK } from "../placesK";

/**
 * Ticket 19, the junction of ticket 21: the ambulance has no beacon or siren on. It turns left and the truck turns right into the same
 * road, where people are on the crosswalk: both let them cross first.
 */
export default crossroad({
  lanes: [52, 80],
  scale: 0.68,
  arms: {
    n: { in: 3, out: 3, centre: "double", dividers: "solid", crosswalk: true, stop: "line", light: "green" },
    e: { centre: "solid", crosswalk: true },
    s: { in: 3, out: 3, centre: "double", dividers: "solid", stop: "line", light: "greenRight" },
    w: {},
  },
  buildings: [[760, 0, 246, 100]],
  trees: [
    [290, 40, 26],
    [290, 130, 24],
    [710, 40, 24],
    [60, 130, 28],
    [170, 120, 26],
    [790, 430, 30],
    [900, 410, 26],
  ],
  vehicles: [
    {
      id: "pair1",
      ...MAN_DARK,
      walks: "e",
      from: "s",
      ahead: 60,
      beyond: 80,
      shift: -17,
      go: 0,
      label: { ka: "ქვეითები", en: "Pedestrians", ru: "Пешеходы" },
      caption: {
        ka: "ქვეითები გზაზე გადადიან: იქ მომხვევი ორივე მძღოლი მათ უთმობს.",
        en: "People are crossing: both drivers turning into that road let them cross.",
        ru: "Пешеходы переходят: оба водителя, поворачивающие туда, им уступают.",
      },
    },
    {
      id: "pair2",
      ...WOMAN_DARK,
      walks: "e",
      from: "s",
      ahead: 70,
      beyond: 80,
      shift: 17,
      numberRight: true,
      go: 0,
    },
    {
      id: "truck",
      ...BOX_TRUCK,
      from: "s",
      to: "e",
      lane: 3,
      go: 5.4,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო მარჯვნივ უხვევს: ჯერ ქვეითებს ატარებს და მერე გადის.",
        en: "The truck turns right: it lets the people cross first, then it goes.",
        ru: "Грузовик поворачивает направо: сначала пропускает пешеходов, потом едет.",
      },
    },
    {
      id: "amb",
      ...AMBULANCE_OFF,
      from: "n",
      to: "e",
      go: 8.4,
      label: { ka: "სასწრაფო", en: "Ambulance", ru: "Скорая" },
      caption: {
        ka: "სასწრაფოს ციმციმა არ უნთია: ისიც უთმობს ქვეითებს და ბოლოს გადის.",
        en: "The ambulance has no beacon on: it also gives way to the people and goes last.",
        ru: "У скорой не включён маячок: она тоже уступает пешеходам и едет последней.",
      },
    },
  ],
});
