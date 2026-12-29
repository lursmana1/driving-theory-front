"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Back from a screen to the list it was opened from: its row (`data-row`) is in the middle again and has the focus.
 * Only when the list appears: a tap that opens a row must not move the list first.
 */
export function useReturnToRow<T extends HTMLElement>(rowId: string | null) {
  const listRef = useRef<T>(null);
  const [openedBefore] = useState(rowId);

  useEffect(() => {
    const row = listRef.current?.querySelector<HTMLElement>(
      `[data-row="${openedBefore}"]`,
    );
    row?.scrollIntoView({ block: "center" });
    row?.focus({ preventScroll: true });
  }, [openedBefore]);

  return listRef;
}
