"use client";

import { useCallback, useRef } from "react";

/** This page's address with another query (none: `{}`). */
export function pageUrl(query: Record<string, string>): URL {
  const url = new URL(window.location.href);
  url.search = new URLSearchParams(query).toString();
  return url;
}

/**
 * A screen that opens over its page and lives in the address, so that the phone's Back (Android button, iOS swipe)
 * closes it instead of leaving the page, and a refresh reopens it. Native `history` calls: Next keeps
 * `useSearchParams` in sync without a server round trip.
 */
export function useAddressEntry(isOpen: boolean) {
  /** Whether this page pushed the entry (then closing = Back). */
  const pushed = useRef(false);

  const open = useCallback(
    (url: URL) => {
      // From one open screen to the next replaces: one Back still returns to the page.
      if (isOpen) {
        window.history.replaceState(null, "", url);
        return;
      }
      window.history.pushState(null, "", url);
      pushed.current = true;
    },
    [isOpen],
  );

  const close = useCallback((pageUrl: URL) => {
    if (pushed.current) {
      pushed.current = false;
      window.history.back();
      return;
    }
    // Opened from a link: closed in place, so Back still goes to the page the user came from.
    window.history.replaceState(null, "", pageUrl);
  }, []);

  return { open, close };
}
