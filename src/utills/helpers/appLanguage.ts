import type { AppLocale } from "@/CONSTS/subjects";
import { routing } from "@/i18n/routing";
import { APP_HOME_HREF, APP_PROFILE_HREF, APP_QUERY } from "./appMode";
import { createPhoneStore } from "./phoneStore";

const STORAGE_KEY = "prava.appLanguage";

/**
 * The language chosen in the app's profile, null before the first choice. The website keeps the language only in the
 * address; the app has no address bar and always starts at `/app`, so it has to remember it.
 */
export const appLanguage = createPhoneStore<AppLocale | null>(
  STORAGE_KEY,
  (raw) => routing.locales.find((l) => raw === JSON.stringify(l)) ?? null,
);

/**
 * Inline in <head>, before the first paint: the app starts in the learner's language, and Google's login, which leads
 * back to the website's profile, ends in the app's. `AppShell` does the same for every other page, a moment later.
 */
export const APP_START_SCRIPT = `(function(){var to={"/app":"${APP_HOME_HREF}","/profile":"${APP_PROFILE_HREF}"}[location.pathname];if(!to||location.hash||!matchMedia("${APP_QUERY}").matches)return;try{var l=JSON.parse(localStorage.getItem("${STORAGE_KEY}"));if(l==="en"||l==="ru")to="/"+l+to}catch(e){}if(to!==location.pathname)location.replace(to)})()`;
