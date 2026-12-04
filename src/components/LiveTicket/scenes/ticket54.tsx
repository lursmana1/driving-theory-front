import { crossroad } from "../crossroad";
import { BLACK_CAR, BUS, MOTORCYCLE, truck } from "../vehicles";

/**
 * Ticket 54, copied from its photo: no signs; the road on the right is unpaved, so it is secondary and the bus goes last. The other three are
 * equal and give way to the right.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: { centre: "dashed" },
    e: {},
    s: { centre: "solid" },
    w: { centre: "solid" },
  },
  surface: <rect x={632} y={199} width={380} height={144} fill="#7a5c43" />,
  grass: [
    [0, 0, 370, 140],
    [650, 0, 356, 140],
    [0, 410, 340, 132],
  ],
  trees: [
    [50, 60, 34],
    [150, 40],
    [240, 80],
    [330, 40, 24],
    [690, 60, 24],
    [780, 40, 32],
    [880, 70],
    [965, 40, 32],
    [280, 460, 40],
  ],
  vehicles: [
    {
      id: "car",
      ...BLACK_CAR,
      from: "s",
      to: "n",
      go: 0,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "გრუნტის გზიდან მომავალი ავტობუსი ყველას უთმობს, ამიტომ მსუბუქი პირველი გადის.",
        en: "The bus from the unpaved road gives way to everyone, so the car goes first.",
        ru: "Автобус с грунтовой дороги уступает всем, поэтому легковой едет первым.",
      },
    },
    {
      id: "moto",
      ...MOTORCYCLE,
      from: "w",
      to: "e",
      go: 2.4,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლს მარჯვნივ მსუბუქი ჰყავდა. ახლა გზა თავისუფალია და ისიც გადის.",
        en: "The car was on the motorcycle's right. Now the way is clear and it goes.",
        ru: "Справа от мотоцикла был легковой. Теперь путь свободен, и он едет.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#f0b323" }),
      from: "n",
      to: "s",
      go: 4.8,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთოს მარჯვნივ მოტოციკლი ჰყავდა, ამიტომ მის შემდეგ გადის.",
        en: "The motorcycle was on the truck's right, so the truck goes after it.",
        ru: "Справа от грузовика был мотоцикл, поэтому грузовик едет после него.",
      },
    },
    {
      id: "bus",
      ...BUS,
      from: "e",
      to: "s",
      go: 7.2,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "გრუნტის გზა მეორეხარისხოვანია, ამიტომ ავტობუსი ბოლოს გადის.",
        en: "An unpaved road is secondary, so the bus goes last.",
        ru: "Грунтовая дорога второстепенная, поэтому автобус едет последним.",
      },
    },
  ],
});
