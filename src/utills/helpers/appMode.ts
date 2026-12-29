import { DEFAULT_CATEGORY_ID } from "@/CONSTS/categories";
import { signsLinkOfPage, signsQuery } from "./signsLink";

/**
 * The site opened as an installed app (Google Play or "Add to Home Screen") on a phone or tablet.
 * The CSS twin is the `installed:` variant in globals.css: keep both the same.
 */
export const APP_QUERY = "(display-mode: standalone) and (width < 64rem)";

/** The app's own first screen (`start_url` in the manifest). The website never links to it. */
export const APP_HOME_HREF = "/app";

/** The app's own tickets: the topics with the learner's progress, then one ticket at a time. */
export const APP_TICKETS_HREF = "/app/tickets";

/** The app's own start of an exam. The exam itself is at `/exam` for both, in the app's look here (`AppExamPage`). */
export const APP_EXAM_HREF = "/app/exam";

/** The app's study plan: choosing one, the day, its steps (`?day=`, `?step=`), all in one screen. */
export const APP_PLAN_HREF = "/app/plan";

/** The app's signs: the groups, one group, one sign, the search, all in one screen (`signsLink.ts`). */
export const APP_SIGNS_HREF = "/app/signs";

/** The app's account, theme and language. `/profile` stays the website's; the app opens its parts by `#weak`, `#exams`. */
export const APP_PROFILE_HREF = "/app/profile";

/**
 * The app's own screen for a website address (locale-less pathname, `location.search`, `location.hash`); null when
 * the app shows the same page as the website. The plain tickets link opens the list of topics in the learner's own
 * category.
 */
export function appPathFor(
  pathname: string,
  search: string,
  hash = "",
): string | null {
  if (pathname === "/") return APP_HOME_HREF;
  if (pathname === "/subjectpicker") return APP_EXAM_HREF;
  if (pathname === "/plan") return APP_PLAN_HREF;
  if (pathname === "/profile" && !hash) return APP_PROFILE_HREF;
  const planDay = pathname.match(/^\/plan\/day\/(\d+)$/)?.[1];
  if (planDay) {
    const step = new URLSearchParams(search).get("step");
    return `${APP_PLAN_HREF}?day=${planDay}${step ? `&step=${step}` : ""}`;
  }
  const signsLink = signsLinkOfPage(pathname, hash);
  if (signsLink) {
    const query = new URLSearchParams(signsQuery(signsLink)).toString();
    return query ? `${APP_SIGNS_HREF}?${query}` : APP_SIGNS_HREF;
  }
  const categoryId = pathname.match(/^\/tickets\/(\d+)$/)?.[1];
  if (!categoryId) return null;

  const params = new URLSearchParams(search);
  const questionId = params.get("questionId");
  if (questionId) return `${APP_TICKETS_HREF}?questionId=${questionId}`;
  const subjects = params.get("subjects");
  if (subjects) {
    return `${APP_TICKETS_HREF}?category=${categoryId}&subjects=${subjects}`;
  }
  if (Number(categoryId) === DEFAULT_CATEGORY_ID) return APP_TICKETS_HREF;
  return `${APP_TICKETS_HREF}?category=${categoryId}`;
}

/**
 * Inline in <head>, so Chrome sees it before it checks the page language. In the installed app Chrome would lay
 * "Translate page?" over the header when the phone is not in Georgian; there the language is chosen in the profile.
 * In a normal browser tab translation still works.
 */
export const NO_TRANSLATE_IN_APP_SCRIPT = `(function(){if(!matchMedia("(display-mode: standalone)").matches)return;var m=document.createElement("meta");m.name="google";m.content="notranslate";document.head.append(m)})()`;
