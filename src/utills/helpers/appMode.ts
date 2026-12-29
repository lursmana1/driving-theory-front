/**
 * The site opened as an installed app (Google Play or "Add to Home Screen") on a phone or tablet.
 * The CSS twin is the `installed:` variant in globals.css: keep both the same.
 */
export const APP_QUERY = "(display-mode: standalone) and (width < 64rem)";

/** The app's own first screen (`start_url` in the manifest). The website never links to it. */
export const APP_HOME_HREF = "/app";

/**
 * Inline in <head>, so Chrome sees it before it checks the page language. In the installed app Chrome would lay
 * "Translate page?" over the header when the phone is not in Georgian; there the language switch is in the header.
 * In a normal browser tab translation still works.
 */
export const NO_TRANSLATE_IN_APP_SCRIPT = `(function(){if(!matchMedia("(display-mode: standalone)").matches)return;var m=document.createElement("meta");m.name="google";m.content="notranslate";document.head.append(m)})()`;
