import { APP_QUERY } from "./appMode";
import { isUnderPath } from "./pathMatch";

/** The installed app held upright: sideways the bar would take too much of the screen. */
export const APP_TAB_BAR_QUERY = `${APP_QUERY} and (height > 30rem)`;

/** Screens where the learner is in the middle of something: a stray tap on a tab would throw it away. */
const FOCUS_PREFIXES = [
  "/exam",
  "/plan/day",
  "/practice",
  "/auth",
  "/createblog",
];

/** Whether a locale-less pathname (`usePathname()` from `@/i18n/navigation`) shows the app's bottom bar. */
export function showsAppTabBar(pathname: string): boolean {
  return !FOCUS_PREFIXES.some((prefix) => isUnderPath(pathname, prefix));
}
