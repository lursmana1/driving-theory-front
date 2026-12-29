import { useCallback, useSyncExternalStore } from "react";

const notOnTheServer = () => false;

/** Whether the media query matches. False in the server's HTML; right from the first render after a tap on a link. */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    notOnTheServer,
  );
}
