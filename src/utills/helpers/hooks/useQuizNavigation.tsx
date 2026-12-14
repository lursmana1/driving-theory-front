// useQuestionNavigation.ts
import { useCallback, useState } from "react";

type Direction = "next" | "prev";

const NONE: readonly number[] = [];

export function useQuestionNavigation(total: number, disabled: boolean) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<Direction>("next");
  /** Questions the user has opened and moved on from (the unanswered ones are skipped). */
  const [leftIndexes, setLeftIndexes] = useState(NONE);

  const move = useCallback(
    (target: number, towards: Direction) => {
      if (disabled || target === index) return;
      setLeftIndexes((left) =>
        left.includes(index) ? left : [...left, index],
      );
      setDirection(towards);
      setIndex(target);
    },
    [disabled, index],
  );

  const prev = useCallback(
    () => move(index > 0 ? index - 1 : total - 1, "prev"),
    [move, index, total],
  );

  const next = useCallback(
    () => move((index + 1) % total, "next"),
    [move, index, total],
  );

  const goTo = useCallback(
    (target: number) => move(target, target > index ? "next" : "prev"),
    [move, index],
  );

  const reset = useCallback(() => {
    setIndex(0);
    setDirection("next");
    setLeftIndexes(NONE);
  }, []);

  return { index, direction, leftIndexes, prev, next, goTo, reset };
}
