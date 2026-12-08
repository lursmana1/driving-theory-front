/**
 * The site footer belongs on content pages (people land on them from search and read), not on app screens
 * (plan, exam, tickets, trainer, profile), where it only gets in the way. A list of content sections, so a
 * new app screen gets no footer by default.
 */
const CONTENT_PREFIXES = [
  "/driving-licence",
  "/signs",
  "/blogs",
  "/yard-exam",
  "/city-exam",
  "/about",
  "/privacy",
];

function matchesPrefix(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

/** Whether a locale-less pathname (`usePathname()` from `@/i18n/navigation`) shows the site footer. */
export function showsSiteFooter(pathname: string): boolean {
  return (
    pathname === "/" ||
    CONTENT_PREFIXES.some((prefix) => matchesPrefix(pathname, prefix))
  );
}
