import { DRIVING_LICENCE_HREF } from "@/CONSTS/drivingLicence";

/**
 * Pages under the header's "More" menu (not in the main `navLinks`), so the
 * main row fits on smaller laptops. `labelKey` resolves against `Header`.
 * `showInBurger: false` keeps a link out of the phone menu, which already
 * fills a 360×640 screen (one more 44 px row would make it scroll).
 */
export const moreInfoLinks = [
  { href: "/city-exam", labelKey: "moreInfoCityExam", showInBurger: true },
  {
    href: "/city-exam/rustavi",
    labelKey: "moreInfoCityRoutes",
    showInBurger: true,
  },
  { href: "/yard-exam", labelKey: "moreInfoYardExam", showInBurger: true },
  {
    href: DRIVING_LICENCE_HREF,
    labelKey: "moreInfoDrivingLicence",
    showInBurger: false,
  },
  { href: "/blogs", labelKey: "navBlog", showInBurger: true },
] as const;
