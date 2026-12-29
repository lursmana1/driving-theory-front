"use client";

import { Link } from "@/i18n/navigation";
import { APP_HOME_HREF, APP_QUERY } from "@/utills/helpers/appMode";
import { useMediaQuery } from "@/utills/helpers/hooks/useMediaQuery";
import PravaLogo from "../../../public/images/jpg/pravaLogo.jpg";
import Image from "next/image";

/** Leads to the front page; in the installed app to the app's own first screen. */
export default function HeaderLogo() {
  const isApp = useMediaQuery(APP_QUERY);
  return (
    <Link
      href={isApp ? APP_HOME_HREF : "/"}
      className="relative flex shrink-0 items-center gap-1.5 text-sm font-bold text-fg transition-opacity after:absolute after:-inset-1.5 hover:opacity-80 sm:text-base md:gap-2 md:text-lg"
    >
      <Image
        src={PravaLogo}
        alt="prava.ge — პრავა"
        width={32}
        height={32}
        className="rounded-full"
      />
      <span className="hidden sm:inline">prava.ge</span>
    </Link>
  );
}
