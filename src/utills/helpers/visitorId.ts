declare global {
  interface Window {
    /** Options the Umami tracker reads once, when its script starts. */
    umamiConfig?: { distinctId?: string };
  }
}

/** localStorage key of the random id that names this browser in Umami. */
export const VISITOR_ID_KEY = "prava.visitorId.v1";

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/**
 * The browser's random visitor id: read from storage, or made and stored on the first call.
 * Umami's own visitor id is a hash of IP and browser, so it changes when a phone moves between
 * networks or the browser updates; this one stays, so a returning person can be recognised.
 * Null when storage is blocked (private mode): then nothing is sent.
 */
export function readOrCreateVisitorId(
  storage: Pick<Storage, "getItem" | "setItem">,
  makeId: () => string,
): string | null {
  try {
    const stored = storage.getItem(VISITOR_ID_KEY);
    if (stored && UUID.test(stored)) return stored;
    const id = makeId();
    storage.setItem(VISITOR_ID_KEY, id);
    return id;
  } catch {
    return null;
  }
}

/**
 * Names this browser in Umami (`distinct id`). Call it before the tracker script starts: an id
 * given later misses the first page view, and Umami counts that one as another visitor. Never throws.
 */
export function nameVisitor() {
  try {
    const id = readOrCreateVisitorId(localStorage, () => crypto.randomUUID());
    if (id) window.umamiConfig = { distinctId: id };
  } catch {
    // Analytics must never break the page.
  }
}
