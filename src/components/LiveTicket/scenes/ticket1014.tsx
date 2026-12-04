import { OnlySign } from "../art";
import { crossroad } from "../crossroad";
import { POLICE } from "../vehicles";

/**
 * Ticket 1014, copied from its photo: red light and the sign "right only", but the police car has its blue beacon on and may go
 * anywhere. The same car shows the directions.
 */
export default crossroad({
  lanes: [84, 80],
  scale: 0.78,
  centreY: 240,
  arms: {
    n: { centre: "solid" },
    e: {},
    s: { centre: "solid", crosswalk: true, stop: "line", light: "red", bigLight: true },
    w: {},
  },
  buildings: [
    [0, 0, 250, 84],
    [756, 0, 250, 84],
  ],
  trees: [
    [320, 60, 28],
    [330, 130, 22],
    [690, 60, 28],
    [80, 440, 38],
    [230, 490, 28],
    [930, 440, 38],
  ],
  surface: (
    <g transform="translate(778 404) scale(1.5)">
      <OnlySign x={0} y={0} way="right" />
    </g>
  ),
  vehicles: [
    {
      id: "right",
      ...POLICE,
      copyOf: "right",
      from: "s",
      to: "e",
      go: 1.8,
      mark: "go",
      label: { ka: "მარჯვნივ", en: "Right", ru: "Направо" },
      caption: {
        ka: "ლურჯი ციმციმა ჩართულია: უსაფრთხოდ თუ ივლი, წითელზეც შეგიძლია გაიარო.",
        en: "The blue beacon is on: if you drive safely, you may go even on red.",
        ru: "Синий маячок включён: если едешь безопасно, можно и на красный.",
      },
    },
    {
      id: "straight",
      ...POLICE,
      copyOf: "right",
      from: "s",
      to: "n",
      go: 5.2,
      mark: "go",
      label: { ka: "პირდაპირ", en: "Straight on", ru: "Прямо" },
      caption: {
        ka: "ნიშანი „მხოლოდ მარჯვნივ“ არ გზღუდავს: პირდაპირაც შეგიძლია.",
        en: "The sign “right only” doesn't bind you: you may go straight on too.",
        ru: "Знак «только направо» тебя не ограничивает: можно и прямо.",
      },
    },
    {
      id: "left",
      ...POLICE,
      copyOf: "right",
      from: "s",
      to: "w",
      go: 8.2,
      mark: "go",
      label: { ka: "მარცხნივ", en: "Left", ru: "Налево" },
      caption: {
        ka: "მარცხნივ მოხვევაც შეგიძლია.",
        en: "You may turn left too.",
        ru: "Налево тоже можно.",
      },
    },
    {
      id: "back",
      ...POLICE,
      copyOf: "right",
      from: "s",
      to: "s",
      go: 11.2,
      mark: "go",
      label: { ka: "მობრუნება", en: "U-turn", ru: "Разворот" },
      caption: {
        ka: "მობრუნებაც შეგიძლია: ციმციმით ყველა მიმართულება ნებადართულია.",
        en: "You may even make a U-turn: with the beacon on, every direction is allowed.",
        ru: "Можно и развернуться: с маячком разрешены все направления.",
      },
    },
  ],
});
