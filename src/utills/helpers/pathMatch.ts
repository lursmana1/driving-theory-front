/** Whether a locale-less pathname is `prefix` itself or a page under it (whole path segments only). */
export function isUnderPath(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

/**
 * Whether a menu link leads to the section on screen. The query and a trailing
 * id don't count: `/tickets/1` is active on every ticket category.
 */
export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return isUnderPath(pathname, href.split("?")[0].replace(/\/\d+$/, ""));
}
